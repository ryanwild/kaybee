package main

import (
	"crypto/rand"
	"encoding/json"
	"fmt"
	"net/http"
)

// In-memory user store (replace with a database or secure storage)
var users map[string]string = map[string]string{
	"user1": "password1",
}

// Function to verify user credentials (replace with your authentication logic)
func verifyUser(username, password string) bool {
	return users[username] == password // Replace with your logic
}

// Function to generate a random string (for authorization code)
func generateRandomString(n int) string {
	b := make([]byte, n)
	rand.Read(b)
	return fmt.Sprintf("%x", b)
}

// In-memory store for authorization codes (replace with secure storage)
type authCode struct {
	clientID string
	scopes   string
}

var authorizationCodes map[string]authCode = make(map[string]authCode)

// Function to check if user is authenticated (replace with your authentication logic)
func isAuthenticated(r *http.Request) bool {
	// Replace with your logic to check for user session or cookie
	return true // Placeholder for now
}

func main() {
	// to authorize the request and get code
	http.HandleFunc("/authorize", handleAuthorize)

	// for code exchange and tokens
	http.HandleFunc("/token", handleAccessToken)

	fmt.Println("OAuth Server listening on port 8080")
	http.ListenAndServe(":8080", nil)
}

func handleAuthorize(w http.ResponseWriter, r *http.Request) {
	clientID := r.URL.Query().Get("client_id")
	redirectURI := r.URL.Query().Get("redirect_uri")
	scopes := r.URL.Query().Get("scope")

	// Validate client ID, redirect URI, and scopes (replace with your validation logic)
	if clientID == "" || redirectURI == "" || scopes == "" {
		http.Error(w, "Invalid request parameters", http.StatusBadRequest)
		return
	}

	// Check if user is authenticated (replace with your authentication logic)
	if !isAuthenticated(r) {
		// Redirect to login page
		http.Redirect(w, r, "/login", http.StatusFound)
		return
	}

	// Generate authorization code
	authorizationCode := generateRandomString(32)

	// Store authorization code (replace with secure storage like database)
	authorizationCodes[authorizationCode] = struct {
		clientID string
		scopes   string
	}{clientID: clientID, scopes: scopes}

	// Construct the redirect URI with authorization code (replace with URL encoding)
	redirectURL := fmt.Sprintf("%s?code=%s", redirectURI, authorizationCode)

	// Redirect user back to client with authorization code
	http.Redirect(w, r, redirectURL, http.StatusFound)
}
func validateClientCredentials(clientid string, clientsecret string) bool {
	return clientid != "" && clientsecret != ""
}

func handleAccessToken(w http.ResponseWriter, r *http.Request) {
	grantType := r.URL.Query().Get("grant_type")
	authorizationCode := r.URL.Query().Get("code")
	clientID := r.URL.Query().Get("client_id")
	clientSecret := r.URL.Query().Get("client_secret")

	// Validate request parameters (replace with your logic)
	if grantType != "authorization_code" || authorizationCode == "" || clientID == "" || clientSecret == "" {
		http.Error(w, "Invalid request parameters", http.StatusBadRequest)
		return
	}

	// Validate client credentials (replace with your mechanism)
	if !validateClientCredentials(clientID, clientSecret) {
		http.Error(w, "Invalid client credentials", http.StatusUnauthorized)
		return
	}

	// Validate authorization code (replace with secure storage)
	authInfo, ok := authorizationCodes[authorizationCode]
	if !ok {
		http.Error(w, "Invalid authorization code", http.StatusBadRequest)
		return
	}

	// Generate access token (replace with secure generation and storage)
	accessToken := generateRandomString(32)

	// ... (add logic to generate refresh token - optional)

	// Respond with access token (replace with appropriate JSON response format)
	response := struct {
		AccessToken string `json:"access_token"`
		TokenType   string `json:"token_type"`
		ExpiresIn   int    `json:"expires_in"`
		AuthInfo    any    `json:"auth_info"`
	}{
		AccessToken: accessToken,
		TokenType:   "bearer",
		ExpiresIn:   3600,
		AuthInfo:    authInfo,
	}

	w.Header().Set("Content-Type", "application/json")
	if err := json.NewEncoder(w).Encode(response); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	// Delete authorization code (optional - replace with logic based on expiry)
	// delete(authorizationCodes, authorizationCode)
}
