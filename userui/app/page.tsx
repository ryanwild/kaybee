import Image from "next/image";
import { auth, login, logout, register } from "./actions";
import Form from "next/form";

export default async function Home() {
  const subject = await auth();

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <ol>
          {subject ? (
            <>
              <li>
                Logged in as <code>{subject.properties.id}</code>.
              </li>
              <li>
                And then check out <code>app/page.tsx</code>.
              </li>
            </>
          ) : (
            <>
              <li>Login with your email and password.</li>
              <li>
                And then check out <code>app/page.tsx</code>.
              </li>
            </>
          )}
        </ol>

        <div>
          {subject ? (
            <form action={logout}>
              <button>Logout</button>
            </form>
          ) : (
            <Form action={register}>
              <h1>Register</h1>
              <label>
                Username:
                <input name="username" type="text" />
              </label>
              <label>
                Email:
                <input name="email" type="email" />
              </label>
              <label>
                Password:
                <input name="password" type="password" />
              </label>
              <button type="submit">Register</button>
            </Form>
          )}
        </div>
      </main>
    </div>
  );
}
