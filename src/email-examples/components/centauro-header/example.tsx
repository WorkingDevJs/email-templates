import { Html, Head, Body, Container, Section, Img, Tailwind } from "@react-email/components";
import * as React from "react";

export default function CentauroHeader() {
  return (
    <Html>
      <Head />
      <Tailwind>
        <Body className="bg-gray-100 font-sans">
          <Container className="bg-white mx-auto p-0 max-w-[600px]">
            <Section className="p-8">
              <Img
                src="https://www.centauro.net/web/images/logo-centauro-header.png"
                alt="Centauro Rent a Car"
                width="180"
                height="auto"
                className="block"
              />
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
