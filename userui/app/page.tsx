import { Container, Flex } from "@radix-ui/themes";
import { auth } from "./actions";

export default async function Home() {
  const subject = await auth();
  return (
    <main>
      <Container size="1">
        <Flex direction="column" align="center">
          {!subject ? <h1>kaybee</h1> : <h1>logged in</h1>}
          <p>saves your browser bookmarks</p>
        </Flex>
      </Container>
    </main>
  );
}
