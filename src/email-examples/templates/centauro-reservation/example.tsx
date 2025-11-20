import { Html, Head, Body, Container, Section, Img, Text, Link, Column, Row, Button, Tailwind } from "@react-email/components";
import * as React from "react";

export default function CentauroReservation() {
  return (
    <Html>
      <Head />
      <Tailwind>
        <Body className="bg-gray-100 font-sans">
          <Container className="bg-white mx-auto p-0 max-w-[600px]">
            {/* Header */}
            <Section className="p-8 pb-0">
              <Img
                src="https://www.centauro.net/web/images/logo-centauro-header.png"
                alt="Centauro Rent a Car"
                width="180"
                height="auto"
                className="block"
              />
            </Section>

            {/* Main Content */}
            <Section className="px-8 py-6">
              <Text className="text-gray-900 text-base mb-4">
                Hola, Carlos
              </Text>
              
              <Text className="text-gray-900 text-base mb-4 leading-relaxed">
                Adjuntamos la prolongación del contrato realizado con <strong>Centauro Rent a Car</strong> sobre tu reserva <strong>nº 22222-222222</strong>
              </Text>

              <Button 
                href="#"
                className="bg-[#002655] text-white px-6 py-3 rounded-full font-medium text-sm mt-2"
              >
                Más información
              </Button>
            </Section>

            {/* Spacer to match visual separation */}
            <Section className="h-12 bg-white"></Section>

            {/* Footer Section */}
            <Section className="p-8 bg-gray-50">
              <Img
                src="https://www.centauro.net/web/images/logo-centauro-header.png"
                alt="Centauro Rent a Car"
                width="140"
                height="auto"
                className="block mb-6"
              />
              
              <Text className="text-gray-900 font-bold text-base mb-1 mt-0">
                ¡Nos vemos muy pronto!
              </Text>
              <Text className="text-gray-900 text-sm mb-6 mt-0">
                El equipo de Centauro Rent a Car
              </Text>

              <Section className="mb-6">
                <Row>
                  <Column width="auto" className="pr-3 align-middle">
                    <Text className="text-gray-900 font-bold text-sm m-0">Síguenos en</Text>
                  </Column>
                  <Column width="36">
                    <Link href="https://youtube.com">
                      <Img src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png" width="28" height="28" alt="YouTube" style={{ display: 'block' }} />
                    </Link>
                  </Column>
                  <Column width="36">
                    <Link href="https://instagram.com">
                      <Img src="https://cdn-icons-png.flaticon.com/512/1384/1384063.png" width="28" height="28" alt="Instagram" style={{ display: 'block' }} />
                    </Link>
                  </Column>
                  <Column width="36">
                    <Link href="https://linkedin.com">
                      <Img src="https://cdn-icons-png.flaticon.com/512/1384/1384014.png" width="28" height="28" alt="LinkedIn" style={{ display: 'block' }} />
                    </Link>
                  </Column>
                  <Column width="36">
                    <Link href="https://twitter.com">
                      <Img src="https://cdn-icons-png.flaticon.com/512/5969/5969020.png" width="28" height="28" alt="X" style={{ display: 'block' }} />
                    </Link>
                  </Column>
                </Row>
              </Section>

              <Text className="text-gray-900 text-sm font-bold mb-8 mt-0">
                ¿Necesitas ayuda? <Link href="#" className="underline text-gray-900">Ponte en contacto con nosotros</Link>
              </Text>

              <Hr className="border-gray-300 my-6 border-t" />

              <Text className="text-gray-900 font-bold text-lg mb-4 mt-0">
                ¡Descarga ya la App de Centauro!
              </Text>

              <Row className="mb-8">
                <Column width="140" className="pr-4">
                  <Link href="#">
                    <Img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" width="130" height="auto" alt="App Store" />
                  </Link>
                </Column>
                <Column width="140">
                  <Link href="#">
                    <Img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" width="130" height="auto" alt="Google Play" />
                  </Link>
                </Column>
              </Row>

              <Hr className="border-gray-300 my-6 border-t" />

              <Text className="text-gray-600 text-xs italic mb-4 mt-0">
                © Centauro Rent a Car
              </Text>
              
              <Link href="#" className="text-gray-900 text-xs underline">
                Textos legales
              </Link>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

const Hr = ({ className }: { className?: string }) => (
  <hr className={`border-t ${className}`} style={{ borderTopStyle: "solid" }} />
);
