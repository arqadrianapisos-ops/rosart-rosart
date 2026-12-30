import { Link } from "react-router-dom"
import { whatsappUrl } from "../data/commerce.js"

// BORRADOR. No publicar hasta completar todos los datos y revisar las obligaciones de la actividad.
const business = {
  legalName: "[Titular fiscal pendiente de confirmar]",
  nif: "[NIF/CIF pendiente]",
  address: "Provenza 50, Barcelona, España",
  email: "rosart.store26@gmail.com",
  registry: "[Datos de registro o autorización, si corresponde]",
}
const contactLink = <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp de Rosart</a>

export default function Legal({ page }) {
  const title = {notice:"Aviso legal",privacy:"Política de privacidad",purchase:"Condiciones de compra",cookies:"Cookies y almacenamiento local"}[page]
  return <section className="legalPage">
    <Link className="legalBack" to="/">← Volver a Rosart</Link>
    <h1 className="sectionTitle">{title}</h1>
    <p className="legalDraft">Borrador pendiente de revisión y datos fiscales. No publicar esta versión.</p>
    {page === "notice" && <>
      <h2>Identificación del comercio</h2>
      <p>Rosart Barcelona es una tienda de regalos artesanales.</p>
      <dl>
        <dt>Titular</dt><dd>{business.legalName}</dd>
        <dt>NIF/CIF</dt><dd>{business.nif}</dd>
        <dt>Dirección</dt><dd>{business.address}</dd>
        <dt>Correo electrónico</dt><dd>{business.email}</dd>
        <dt>Contacto</dt><dd>{contactLink}</dd>
        <dt>Registro y autorizaciones</dt><dd>{business.registry}</dd>
      </dl>
      <h2>Uso del sitio</h2><p>El catálogo permite consultar los productos y preparar una solicitud de pedido por WhatsApp. No se realiza ningún cobro en la web. Las condiciones aplicables se encuentran en las <Link to="/condiciones-compra">condiciones de compra</Link>.</p>
      <h2>Propiedad intelectual</h2><p>Los textos, fotografías y elementos de marca de Rosart se protegen conforme a la normativa aplicable y a los derechos de sus titulares. Las marcas de terceros pertenecen a sus respectivos titulares.</p>
    </>}
    {page === "privacy" && <>
      <h2>Responsable y contacto</h2><p>{business.legalName}, {business.address}. Correo: {business.email}. Contacto: {contactLink}.</p>
      <h2>Datos y finalidad</h2><p>Tratamos los datos facilitados al consultar o pedir un producto, como nombre, teléfono, mensajes, datos de entrega y facturación, para responder, preparar el pedido, gestionar la entrega, atender incidencias y cumplir las obligaciones legales. El formulario de contacto prepara un mensaje para enviar a WhatsApp; no lo envía a un servidor de Rosart desde la web.</p>
      <h2>Base jurídica</h2><p>Las consultas vinculadas a pedidos se atienden para tramitar solicitudes previas a una posible contratación; los pedidos se gestionan para ejecutar el contrato. La documentación fiscal y contable se conserva por obligación legal.</p>
      <h2>Conservación</h2><p>Los datos se conservan durante la gestión de la consulta o pedido y después únicamente durante los plazos aplicables a obligaciones legales y posibles responsabilidades.</p>
      <h2>Destinatarios y servicios externos</h2><p>El sitio está alojado en Netlify. Las solicitudes se envían mediante WhatsApp, servicio externo con su propia política de privacidad. Cuando corresponda, pueden intervenir proveedores necesarios para la entrega, el pago o la gestión administrativa, así como autoridades legalmente competentes. [Confirmar destinatarios, contratos de tratamiento y garantías de transferencias internacionales antes de publicar].</p>
      <p>No se deben enviar datos de tarjetas ni credenciales bancarias por WhatsApp. [Confirmar tratamientos adicionales, comunicaciones comerciales y decisiones automatizadas].</p>
      <h2>Tus derechos</h2><p>Puedes solicitar acceso, rectificación, supresión, limitación, oposición o portabilidad cuando proceda, y retirar tu consentimiento si el tratamiento se basa en él. Contacta en {business.email}. También puedes presentar una reclamación ante la <a href="https://www.aepd.es/" target="_blank" rel="noopener noreferrer">Agencia Española de Protección de Datos</a>.</p>
      <p>Consulta también <Link to="/cookies">Cookies y almacenamiento local</Link>.</p>
    </>}
    {page === "purchase" && <>
      <h2>Cómo realizar un pedido</h2><p>Elige los productos o consulta directamente por WhatsApp. El carrito permite estimar el importe, pero no supone una compra ni un cobro. Antes de aceptar el pedido, confirmaremos por escrito sus características, disponibilidad, personalización, precio total, impuestos aplicables, entrega y forma de pago. Todos los precios incluyen los impuestos aplicables. Los gastos de envío se calculan por separado.</p>
      <h2>Preparación y personalización</h2><p>Los productos por encargo se preparan en 48 horas, salvo que se acuerde otro plazo. La personalización y cualquier coste adicional se confirman antes de aceptar el pedido. Las pequeñas variaciones propias del trabajo artesanal no excluyen los derechos legales de conformidad del producto.</p>
      <h2>Entregas en Barcelona</h2><ul><li>Hasta 3 km: 3 €.</li><li>Más de 3 y hasta 8 km: 5 €.</li><li>Más de 8 km: consultar presupuesto y disponibilidad.</li></ul><p>Calculamos la distancia desde Carrer de Provença, 50, Barcelona. El importe, la fecha y el horario de entrega definitivos se acuerdan por WhatsApp antes de formalizar el pedido. Para entregas urgentes, consulta disponibilidad. </p><h2>Envíos a España y Europa</h2><p>Los envíos a otros destinos se valoran mediante Correos o empresas de transporte, según país, código postal, peso, dimensiones y restricciones del producto. Los gastos de envío corren a cargo del cliente. Antes de contratar se confirmarán por escrito el precio total, plazo y condiciones aplicables. No se ofrecen envíos internacionales de productos con alcohol sin comprobar previamente los requisitos específicos.</p>
      <h2>Pago</h2><p>La forma de pago se acuerda con el cliente antes de confirmar el pedido. Esta web no solicita ni procesa datos bancarios. [Completar medios de pago admitidos].</p>
      <h2>Cancelaciones de pedidos</h2><p>Puedes solicitar la cancelación de tu pedido por WhatsApp con un mínimo de 24 horas de antelación a la fecha y hora de envío o entrega acordadas. Si falta menos tiempo, contáctanos lo antes posible para valorar la situación. Esta condición comercial no limita los derechos de desistimiento, reembolso o reclamación que reconoce la ley.</p>
      <h2>Devoluciones y derecho de desistimiento</h2><p>En las compras a distancia de productos que no estén excluidos legalmente, puedes desistir sin indicar motivo dentro de los 14 días naturales desde su recepción. Comunica tu decisión de forma inequívoca a {business.email} o a la dirección comercial. Puedes usar el modelo inferior, aunque no es obligatorio.</p>
      <p>Devuelve el producto dentro de los 14 días naturales siguientes a la comunicación. Se devolverán los pagos, incluidos los gastos de entrega ordinaria cuando correspondan, en el plazo legal de 14 días desde la comunicación; en los casos previstos por la ley, el reembolso puede esperar a recibir el bien o prueba de su devolución. En caso de desistimiento sin defecto del producto, los gastos directos de devolución corren a cargo del cliente, cuando legalmente corresponda. Contacta con Rosart para recibir las instrucciones y la dirección de devolución. [Completar dirección de retorno antes de publicar].</p>
      <p>No se admiten devoluciones por cambio de opinión de productos confeccionados según las especificaciones del cliente o claramente personalizados (por ejemplo, con nombres, iniciales, fechas o dedicatorias). La mera elaboración artesanal o por encargo no supone por sí sola una excepción al desistimiento. Si existe un defecto, daño o error atribuible a Rosart, se mantienen íntegramente los derechos legales del cliente, incluso en los productos personalizados.</p>
      <h2>Modelo de desistimiento</h2><div className="legalForm"><p>A la atención de {business.legalName}, {business.address}, {business.email}:</p><p>Comunico que desisto del contrato de venta de los siguientes bienes: __________.</p><p>Pedido el / recibido el: __________.</p><p>Nombre y dirección del consumidor: __________.</p><p>Fecha: __________. Firma (solo si se presenta en papel): __________.</p></div>
      <h2>Garantía y reclamaciones</h2><p>Si el producto llega dañado, es incorrecto o presenta una falta de conformidad, contacta con Rosart por WhatsApp o correo electrónico. Cuando la incidencia sea responsabilidad de Rosart, asumiremos los gastos necesarios de recogida, devolución y, si corresponde, nuevo envío. La reparación, sustitución, reducción del precio o reembolso se gestionarán conforme a los derechos y plazos legales aplicables, sin coste para el cliente cuando corresponda. Puedes acudir también a la <a href="https://consum.gencat.cat/" target="_blank" rel="noopener noreferrer">Agència Catalana del Consum</a>.</p>
      <h2>Productos con alimentos y bebidas</h2><p>Los productos que incluyen alcohol solo se venden y entregan a personas mayores de edad. [Confirmar procedimiento de verificación de edad, autorizaciones aplicables e información alimentaria y alérgenos de cada producto antes de ofrecerlo].</p>
    </>}
    {page === "cookies" && <>
      <h2>Almacenamiento del carrito</h2><p>La tienda utiliza almacenamiento local del navegador para conservar los identificadores y cantidades de los productos que añades al carrito. La clave utilizada es <code>rosart_cart_es_v1</code>. Se mantiene en tu navegador hasta que vacíes el carrito o elimines los datos del sitio. No contiene tu nombre, teléfono ni datos bancarios.</p>
      <h2>Servicios de terceros</h2><p>Al elegir un enlace a WhatsApp accederás a un servicio externo, sujeto a sus propias condiciones y tecnologías. [Verificar las cookies y tecnologías de almacenamiento realmente utilizadas por el sitio y su alojamiento antes de publicar esta política].</p>
      <h2>Gestionar el almacenamiento</h2><p>Puedes eliminar los datos almacenados desde la configuración de tu navegador. Si lo haces, el carrito dejará de recordar los productos seleccionados.</p>
    </>}
  </section>
}
