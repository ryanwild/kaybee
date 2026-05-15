import { Container, Flex } from "@radix-ui/themes";
import Image from "next/image";
import { auth } from "./actions";

export default async function Home() {
  const subject = await auth();
  return (
    <main>
      <Container size="1">
        <Flex direction="column" align="center">
          <Image
            src="/kaybee.png"
            style={{ objectFit: "contain" }}
            loading="eager"
            width="500"
            height="500"
            alt="Kaybee"
          />
          {!subject ? <h1>kaybee</h1> : <h1>logged in</h1>}
          <p>saves your browser bookmarks</p>
        </Flex>
      </Container>
    </main>
  );
}
