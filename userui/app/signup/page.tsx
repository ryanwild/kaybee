"use client";

import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  TextField,
} from "@radix-ui/themes";
import Form from "next/form";
import { Pencil2Icon } from "@radix-ui/react-icons";
import { Label } from "radix-ui";
import { signUp, SignUpFormState } from "../actions";
import { useActionState } from "react";

const initialState: SignUpFormState = {
  status: "success",
  message: "",
};

export default function SignUp() {
  const [state, formAction, pending] = useActionState(signUp, initialState);
  return (
    <Container size="1" pt="8">
      {state?.status && <p aria-live="polite">{state.status}</p>}
      <Form action={formAction}>
        <Flex gap="4" direction="column" justify="between" display="flex">
          <Heading as="h1" align="center">
            Sign Up
          </Heading>
          <Label.Root className="LabelRoot" htmlFor="register-username">
            Username
          </Label.Root>
          <TextField.Root
            id="register-username"
            name="username"
            type="text"
            autoComplete="username"
            placeholder="Usesrname"
          />
          <Label.Root className="LabelRoot" htmlFor="register-email">
            Email
          </Label.Root>
          <TextField.Root
            id="register-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Email"
          />
          <Label.Root className="LabelRoot" htmlFor="register-password">
            Password
          </Label.Root>
          <TextField.Root
            id="register-password"
            name="password"
            type="password"
            placeholder="Password"
          />
          <Box width="100%" pt="2">
            <Button type="submit" loading={pending}>
              <Pencil2Icon /> Sign Up
            </Button>
          </Box>
        </Flex>
      </Form>
    </Container>
  );
}
