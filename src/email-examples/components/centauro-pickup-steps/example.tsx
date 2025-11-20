import { Html, Head, Body, Container, Section, Img, Text, Column, Row, Tailwind } from "@react-email/components";
import * as React from "react";

export default function CentauroPickupSteps() {
  return (
    <Html>
      <Head />
      <Tailwind>
        <Body className="bg-white font-sans">
          <Container className="bg-white mx-auto p-0 max-w-[600px]">
            <Section className="p-8">
              {/* Title */}
              <Text className="text-[#002655] font-bold text-xl m-0 mb-8 border-b-2 border-[#00a0df] inline-block pb-1">
                El día de la recogida
              </Text>

              {/* Step 1 */}
              <Row className="mb-8">
                <Column width="50%" className="align-middle pr-4 relative">
                  {/* Simulated Badge + Image approach. 
                      In real email dev, the badge is often baked into the image or 
                      placed in a separate table cell if layout permits. 
                      Here we'll place it visually close. */}
                   <div style={{ position: 'relative', display: 'inline-block' }}>
                      <Img 
                        src="https://via.placeholder.com/200x200/e5e5e5/000000?text=SmartKey+Kiosk" 
                        alt="SmartKey Kiosk" 
                        width="180" 
                        height="180" 
                        className="rounded-full object-cover"
                      />
                      <div style={{ 
                        position: 'absolute', 
                        top: 0, 
                        left: 0, 
                        backgroundColor: '#1e2b58', 
                        color: 'white', 
                        width: '40px', 
                        height: '40px', 
                        borderRadius: '50%', 
                        textAlign: 'center', 
                        lineHeight: '40px', 
                        fontSize: '20px', 
                        fontWeight: 'bold' 
                      }}>1</div>
                   </div>
                </Column>
                <Column width="50%" className="align-middle pl-4">
                  <Text className="text-gray-900 text-sm m-0">
                    <strong>Dirígete directamente a nuestra zona de recogida</strong> de coche conectado SmartKey en el parking, <strong>sin pasar por mostrador</strong>
                  </Text>
                </Column>
              </Row>

              {/* Step 2 */}
              <Row className="mb-8">
                <Column width="50%" className="align-middle pr-4">
                  <Text className="text-gray-900 text-sm m-0">
                    <strong>Inicia el proceso de recogida desde tu móvil</strong> accediendo a tu área privada desde nuestra App o web y entrando en tu reserva.
                  </Text>
                  <Text className="text-gray-900 text-sm mt-4 mb-0">
                    Una vez iniciado el proceso te indicaremos en que plaza está tu coche.
                  </Text>
                </Column>
                <Column width="50%" className="align-middle pl-4 text-right">
                   <div style={{ position: 'relative', display: 'inline-block' }}>
                      <Img 
                        src="https://via.placeholder.com/200x200/e5e5e5/000000?text=Mobile+Scan" 
                        alt="Mobile Scan" 
                        width="180" 
                        height="180" 
                        className="rounded-full object-cover"
                      />
                      <div style={{ 
                        position: 'absolute', 
                        top: 0, 
                        left: 0, 
                        backgroundColor: '#1e2b58', 
                        color: 'white', 
                        width: '40px', 
                        height: '40px', 
                        borderRadius: '50%', 
                        textAlign: 'center', 
                        lineHeight: '40px', 
                        fontSize: '20px', 
                        fontWeight: 'bold' 
                      }}>2</div>
                   </div>
                </Column>
              </Row>

              {/* Step 3 */}
              <Row className="mb-8">
                <Column width="50%" className="align-middle pr-4">
                   <div style={{ position: 'relative', display: 'inline-block' }}>
                      <Img 
                        src="https://via.placeholder.com/200x200/e5e5e5/000000?text=Keys+in+Glovebox" 
                        alt="Keys in Glovebox" 
                        width="180" 
                        height="180" 
                        className="rounded-full object-cover"
                      />
                      <div style={{ 
                        position: 'absolute', 
                        top: 0, 
                        left: 0, 
                        backgroundColor: '#1e2b58', 
                        color: 'white', 
                        width: '40px', 
                        height: '40px', 
                        borderRadius: '50%', 
                        textAlign: 'center', 
                        lineHeight: '40px', 
                        fontSize: '20px', 
                        fontWeight: 'bold' 
                      }}>3</div>
                   </div>
                </Column>
                <Column width="50%" className="align-middle pl-4">
                  <Text className="text-gray-900 text-sm m-0">
                    Durante el proceso <strong>te pediremos escanear el código QR situado en la luna delantera del coche que te hemos asignado.</strong>
                  </Text>
                  <Text className="text-gray-900 text-sm mt-4 mb-0">
                    <strong>Encontrarás las llaves del coche en la guantera, utilízalas durante tu alquiler</strong>
                  </Text>
                </Column>
              </Row>

            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
