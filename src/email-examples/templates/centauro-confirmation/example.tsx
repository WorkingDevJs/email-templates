import { Html, Head, Body, Container, Section, Img, Text, Link, Column, Row, Button, Tailwind, Hr } from "@react-email/components";
import * as React from "react";

export default function CentauroConfirmation() {
  return (
    <Html>
      <Head />
      <Tailwind>
        <Body className="bg-gray-100 font-sans">
          <Container className="bg-white mx-auto p-0 max-w-[600px]">
            {/* Header */}
            <Section className="p-8 pb-4">
              <Img
                src="https://www.centauro.net/web/images/logo-centauro-header.png"
                alt="Centauro Rent a Car"
                width="140"
                height="auto"
                className="block mb-6"
              />
              <Text className="text-gray-900 font-bold text-lg mb-2">
                ¡Hola, Carlos!
              </Text>
              <Text className="text-gray-900 text-sm m-0">
                Gracias por confiar en Centauro Rent a Car.
              </Text>
              <Text className="text-gray-900 text-sm m-0">
                Tu reserva con nº <strong>23456789</strong> está confirmada
              </Text>
            </Section>

            {/* App Banner */}
            <Section className="px-8 pb-8">
              <Section className="bg-[#ffcc00] rounded-lg p-4 flex flex-row">
                <Row>
                  <Column width="60">
                     <Img src="https://via.placeholder.com/50x100/ffffff/000000?text=App" width="40" height="80" alt="App Preview" className="mx-auto" />
                  </Column>
                  <Column>
                    <Text className="text-gray-900 font-bold text-base m-0 mb-1">
                      ¡Descarga ya la App de Centauro!
                    </Text>
                    <Text className="text-gray-900 text-xs m-0 mb-2">
                      Evita esperas y haz tu check-in online
                    </Text>
                    <Row>
                      <Column width="100" className="pr-2">
                        <Img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" width="90" height="auto" alt="App Store" />
                      </Column>
                      <Column width="100">
                        <Img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" width="90" height="auto" alt="Google Play" />
                      </Column>
                    </Row>
                  </Column>
                </Row>
              </Section>
            </Section>

            {/* Pickup / Return Info */}
            <Section className="px-8 pb-6">
              <Row className="mb-4">
                <Column width="80" className="align-top">
                  <Text className="text-gray-900 font-bold text-xs m-0">Recogida:</Text>
                </Column>
                <Column>
                  <Text className="text-gray-900 text-xs m-0">
                    Aeropuerto de Madrid - C/Trespaderne, 17 <Link href="#" className="underline text-gray-900 font-bold">Ver mapa</Link>
                  </Text>
                  <Text className="text-gray-900 text-xs m-0">
                    25/01/26 10:00h
                  </Text>
                </Column>
              </Row>
              <Row>
                <Column width="80" className="align-top">
                  <Text className="text-gray-900 font-bold text-xs m-0">Devolución:</Text>
                </Column>
                <Column>
                  <Text className="text-gray-900 text-xs m-0">
                    Aeropuerto de Madrid - C/Trespaderne <Link href="#" className="underline text-gray-900 font-bold">Ver mapa</Link>
                  </Text>
                  <Text className="text-gray-900 text-xs m-0">
                    29/01/26 10:00h
                  </Text>
                </Column>
              </Row>
            </Section>

            {/* Courtesy Bus */}
            <Section className="px-8 pb-6">
              <Section className="border border-[#ffcc00] rounded-lg p-4">
                <Row>
                  <Column width="120">
                    <Img src="https://via.placeholder.com/100x60/e5e5e5/000000?text=Car" width="100" height="auto" alt="Car" />
                  </Column>
                  <Column className="pl-4">
                    <Text className="text-gray-900 font-bold text-xs m-0 mb-2">
                      ¿Vienes desde alguna de las terminales?
                      <br />
                      <Link href="#" className="underline">Ver instrucciones bus de cortesía</Link>
                    </Text>
                    <Button href="#" className="bg-[#002655] text-white text-[10px] px-3 py-1.5 rounded-full font-bold">
                      Descargar en PDF
                    </Button>
                  </Column>
                </Row>
              </Section>
              <Text className="text-gray-500 text-[10px] mt-4 text-center">
                Horario de atención: Todos los días de 07:00 - 23:00
              </Text>
            </Section>

            {/* Main CTA */}
            <Section className="px-8 pb-8 text-center">
              <Button href="#" className="bg-[#002655] text-white text-sm px-6 py-3 rounded-full font-bold w-full">
                Ver o modificar reserva
              </Button>
            </Section>

            {/* Car Details */}
            <Section className="px-8 pb-8 bg-gray-50 pt-8">
              <Text className="text-gray-900 font-bold text-lg mb-1">Tu alquiler</Text>
              <Text className="text-gray-600 text-xs mb-4">Grupo B - Seat Ibiza o similar</Text>
              
              <Row>
                <Column width="50%">
                  <Text className="text-gray-900 text-[10px] leading-relaxed mb-2">
                    En el caso de no disponer del modelo de coche seleccionado, nos comprometemos a entregar uno de la misma categoría o superior.
                  </Text>
                  <Text className="text-gray-900 text-xs font-bold m-0">
                    Incluye cobertura total - SMART
                  </Text>
                  <Text className="text-gray-900 text-xs font-bold m-0">
                    Km Ilimitados
                  </Text>
                </Column>
                <Column width="50%">
                   <Img src="https://via.placeholder.com/200x100/e5e5e5/000000?text=Seat+Ibiza" width="200" height="auto" alt="Car" />
                </Column>
              </Row>
            </Section>

            {/* Documentation */}
            <Section className="p-8">
              <Text className="text-gray-900 font-bold text-sm mb-4">
                ¿Qué documentación necesitas para tu recogida?
              </Text>
              <ul className="list-none p-0 m-0">
                <li className="flex items-center mb-2 text-xs text-gray-900">
                  <span className="text-green-500 mr-2">✓</span> Tarjeta de crédito / débito nominativa aceptada por Centauro
                </li>
                <li className="flex items-center mb-2 text-xs text-gray-900">
                  <span className="text-green-500 mr-2">✓</span> DNI o pasaporte en vigor
                </li>
                <li className="flex items-center mb-2 text-xs text-gray-900">
                  <span className="text-green-500 mr-2">✓</span> Carnet de conducir en vigor
                </li>
              </ul>

              <Text className="text-gray-900 font-bold text-xs mt-6 mb-1">
                ¡Ahorra tiempo y haz tu check-in online ya!
              </Text>
              <Text className="text-gray-600 text-[10px] mb-4">
                Una vez hecho, ya no será necesario mostrar tu documentación en el mostrador
              </Text>
              <Button href="#" className="bg-[#002655] text-white text-xs px-4 py-2 rounded-full font-bold">
                Check-in
              </Button>
            </Section>

            {/* Add-ons */}
            <Section className="px-8 pb-8">
              <Section className="bg-[#ffcc00] rounded-lg p-6">
                <Text className="text-gray-900 font-bold text-sm mb-4">
                  Complementa tu reserva
                </Text>
                
                <div className="border-b border-black/10 pb-2 mb-2 flex justify-between">
                  <Text className="text-gray-900 text-xs m-0">Conductor adicional</Text>
                  <Text className="text-[#002655] text-xs font-bold m-0">+ Añadir</Text>
                </div>
                <div className="border-b border-black/10 pb-2 mb-2 flex justify-between">
                  <Text className="text-gray-900 text-xs m-0">Cobertura internacional</Text>
                  <Text className="text-[#002655] text-xs font-bold m-0">+ Añadir</Text>
                </div>
                <div className="flex justify-between">
                  <Text className="text-gray-900 text-xs m-0">Silla bebe y/o niño</Text>
                  <Text className="text-[#002655] text-xs font-bold m-0">+ Añadir</Text>
                </div>
              </Section>
            </Section>

            {/* Price Breakdown */}
            <Section className="px-8 pb-8">
              <Section className="border border-[#ffcc00] rounded-lg p-6">
                <Row className="mb-2">
                  <Column>
                    <Text className="text-gray-900 font-bold text-sm m-0">Total del importe</Text>
                    <Text className="text-gray-500 text-[10px] m-0">Pagado con tarjeta</Text>
                  </Column>
                  <Column className="text-right">
                    <Text className="text-gray-900 font-bold text-lg m-0">73,54€</Text>
                  </Column>
                </Row>
                
                <Text className="text-gray-900 text-xs underline font-bold mb-4 cursor-pointer">Ver desglose ▼</Text>

                <Text className="text-gray-900 font-bold text-xs mb-2">Alquiler del coche</Text>
                <Row className="mb-1">
                  <Column><Text className="text-gray-600 text-[10px] m-0">Grupo D2: Seat Ibiza Auto o similar</Text></Column>
                  <Column className="text-right"><Text className="text-gray-600 text-[10px] m-0">Incluido</Text></Column>
                </Row>
                <Row className="mb-4">
                  <Column><Text className="text-gray-600 text-[10px] m-0">Paquete</Text></Column>
                  <Column className="text-right"><Text className="text-gray-600 text-[10px] m-0">PREMIUM</Text></Column>
                </Row>

                <Text className="text-gray-900 font-bold text-xs mb-2">Servicios</Text>
                <Row className="mb-1">
                  <Column><Text className="text-gray-600 text-[10px] m-0">1 x Conductor adicional gratis</Text></Column>
                  <Column className="text-right"><Text className="text-gray-600 text-[10px] m-0">INCLUIDO</Text></Column>
                </Row>
                <Row className="mb-1">
                  <Column><Text className="text-gray-600 text-[10px] m-0">1 x Lleno - Lleno con recogida sin esperas</Text></Column>
                  <Column className="text-right"><Text className="text-gray-600 text-[10px] m-0">Incluido</Text></Column>
                </Row>
                 <Row className="mb-4">
                  <Column><Text className="text-gray-600 text-[10px] m-0">1 x Cobertura total sin franquicia</Text></Column>
                  <Column className="text-right"><Text className="text-gray-600 text-[10px] m-0">Incluido</Text></Column>
                </Row>

                <Row className="mt-4 pt-4 border-t border-gray-200">
                  <Column>
                    <Text className="text-gray-900 font-bold text-xs m-0">Importe pendiente de pago</Text>
                    <Text className="text-gray-500 text-[10px] m-0">Lorem ipsum concepto pendiente de pago</Text>
                    <Link href="#" className="text-gray-900 text-[10px] underline font-bold">Pagar ahora</Link>
                  </Column>
                  <Column className="text-right align-top">
                    <Text className="text-gray-900 font-bold text-sm m-0">35,48€</Text>
                  </Column>
                </Row>
              </Section>
            </Section>

            {/* Deposit Info */}
            <Section className="px-8 pb-8">
              <Text className="text-gray-900 font-bold text-xs mb-2">Depósito en tu tarjeta de crédito/débito</Text>
              <Text className="text-gray-600 text-[10px] leading-relaxed m-0">
                Para los servicios contratados de Basic y Comfort es necesario dejar un depósito en la tarjeta de crédito/débito de entre 900 - 2.100€ (dependiendo del grupo de vehículo) para cubrir cualquier posible daño que garantice el importe de la franquicia. Este importe no será retenido en tu tarjeta si contratas el paquete Premium, o si añades la cobertura Smart a tu reserva, tanto online como en la sucursal.
                <br />
                El depósito se te devolverá al finalizar el alquiler tras revisar que no haya daños nuevos en el vehículo.
              </Text>
            </Section>

            {/* FAQ */}
            <Section className="px-8 pb-8">
              <Text className="text-gray-900 font-bold text-xs mb-2">¿Tienes alguna duda?</Text>
              <Text className="text-gray-600 text-[10px] m-0 mb-1">
                Te resolvemos las dudas más frecuentes sobre todos nuestros servicios.
              </Text>
              <Link href="#" className="text-gray-900 text-[10px] underline font-bold">Preguntas frecuentes</Link>
            </Section>

            {/* Footer */}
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
