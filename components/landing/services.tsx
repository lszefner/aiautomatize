export default function ServicesTab() {
  return (
    <div className="max-w-screen-xl mx-auto px-4 py-12" id="services">
      <h1 className="text-5xl font-bold text-center mb-4">Nos solutions</h1>
      <div className="w-16 h-1 bg-blue-500 mx-auto mb-8"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="max-w-sm mx-auto p-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-center mb-4">
              <i className="fas fa-user text-blue-600 text-3xl"></i>
            </div>
            <h2 className="text-lg font-bold text-center mb-4">
              Asistentes Inteligentes
            </h2>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>- Atención al cliente</li>
              <li>- calificación de usuarios</li>
              <li>- Múltiples idiomas</li>
              <li>- recomendación de producto/servcio</li>
              <li>- Agendamiento de citas</li>
              <li>- Seguimiento de pedidos</li>
              <li>- Derivación al Humano</li>
              <li>- Soluciones personalizadas</li>
            </ul>
            <div className="mt-6">
              <button className="bg-blue-600 text-white text-sm py-2 px-4 rounded-full block mx-auto">
                Saber más
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-center mb-4">
            <i className="fas fa-rocket text-blue-600 text-3xl"></i>
          </div>
          <h2 className="text-lg font-bold text-center mb-4">
            Consultoría Personalizada
          </h2>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>- Primera toma de contacto</li>
            <li>- Identificación de casos de uso</li>
            <li>- Creación de demo</li>
            <li>- Planificación de proyecto</li>
          </ul>
          <div className="mt-6">
            <button className="bg-blue-600 text-white text-sm py-2 px-4 rounded-full block mx-auto">
              Saber más
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-center mb-4">
            <i className="fas fa-microphone text-blue-600 text-3xl"></i>
          </div>
          <h2 className="text-lg font-bold text-center mb-4">Call center IA</h2>
          <p className="text-sm text-gray-600">
            ¿Sabías que es posible automatizar tus llamadas utilizando incluso
            tu propia voz? Nuestro servicio te permite gestionar llamadas de
            forma personalizada y eficiente, con la opción de supervisar y tomar
            el control cuando lo necesites.
          </p>
          <div className="mt-6">
            <button className="bg-blue-600 text-white text-sm py-2 px-4 rounded-full block mx-auto">
              Saber más
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
