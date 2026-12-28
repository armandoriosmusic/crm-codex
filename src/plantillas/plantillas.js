'use strict';

const guitarTemplates = {
  email: {
    subject: 'Info Guitarra iniciación - El Cañaveral',
    copy: 'Copiar email',
    label: 'Mensaje para adaptar',
    body: `Hola [Nombre],

Soy [Remitente], de la Escuela de Música de Cañaveral. Muchas gracias por ponerte en contacto a través del formulario de la web.

He visto que quieres empezar con la guitarra. ¿Qué música te gusta escuchar y qué te gustaría llegar a tocar? Así Dani, nuestro profesor, puede hacerse una idea de lo que buscas.

Las clases son en grupos reducidos de hasta 4 personas, organizados por edad y nivel. Tenemos [plaza disponible] en un grupo de adultos que empezó desde cero hace pocas semanas. Se reúne los miércoles a las 21:00 y cada clase dura una hora.

Si te viene bien, podemos organizar una clase de prueba el miércoles [fecha] a las 21:00. Así Dani podrá conocerte un poco y podrás probar cómo se trabaja en el grupo.

La clase de prueba cuesta 20 €. Si decides inscribirte, ese importe se descontará del pago de la matrícula.

¿Me confirmas si puedes venir el miércoles [fecha] a las 21:00?

Un saludo,
[Remitente]`,
  },
  whatsapp: {
    copy: 'Copiar WhatsApp',
    label: 'Mensaje para adaptar',
    body: `Hola, [Nombre]. Soy [Remitente], de la Escuela de Música de Cañaveral. Gracias por escribirnos por el formulario 😊

Me comentas que quieres empezar con la guitarra. ¿Hay algún estilo o alguna canción que te gustaría aprender a tocar?

Tenemos [plaza disponible] en un grupo de iniciación para adultos con Dani. Son grupos de hasta 4 personas, los miércoles a las 21:00, durante una hora.

Te propongo una clase de prueba el miércoles [fecha] a las 21:00. Cuesta 20 € y, si te inscribes, te descontamos ese importe del pago de la matrícula. ¿Te puedo confirmar para esa sesión?`,
  },
  llamada: {
    copy: 'Copiar guion',
    label: 'Guion para adaptar',
    body: `ABRIR LA LLAMADA
Hola, [Nombre], soy [Remitente], de la Escuela de Música de Cañaveral. Te llamo por el formulario que nos enviaste sobre guitarra. ¿Te viene bien hablar un par de minutos?

CONOCER SU OBJETIVO
¿Empiezas desde cero o ya has tocado algo? ¿Qué música te gusta y qué te haría ilusión aprender a tocar?

PRESENTAR EL GRUPO
Tenemos [plaza disponible] en un grupo de iniciación para adultos que empezó hace pocas semanas. Lo lleva Dani. Son grupos de hasta 4 personas, organizados por edad y nivel. La clase dura una hora, los miércoles a las 21:00.

PROPONER LA PRUEBA
Te propongo venir el miércoles [fecha] a las 21:00. Dani podrá conocerte y podrás probar la dinámica del grupo. La prueba cuesta 20 € y, si decides inscribirte, te descontamos ese importe del pago de la matrícula.

CERRAR
¿Puedes venir ese miércoles a las 21:00? Si le encaja, confirma su asistencia. Si necesita pensarlo, aclara sus dudas y acuerda cuándo os dará una respuesta sobre esa sesión.`,
  },
};

const instruments = {
  guitarra: { activity: 'Guitarra de iniciación', title: 'Guitarra de iniciación · Adultos', channels: guitarTemplates },
  piano: {
    activity: 'Piano de iniciación',
    title: 'Piano de iniciación',
    channels: {
      email: {
        subject: 'Info Piano iniciación - El Cañaveral',
        body: `Hola [Nombre],

Soy [Remitente], de la Escuela de Música de Cañaveral. Gracias por escribirnos a través del formulario de la web.

He visto que te interesa empezar con el piano. ¿Partes de cero o has tocado un poco antes? También me gustaría saber qué música te gusta y si hay alguna canción que te haría ilusión aprender.

Te propongo una clase de prueba el [día y fecha] a las [hora]. La prueba cuesta [importe] €. Si decides inscribirte, ese importe se descontará del pago de la matrícula.

¿Me confirmas si puedes venir a esa sesión?

Un saludo,
[Remitente]`,
      },
      whatsapp: {
        body: `Hola, [Nombre]. Soy [Remitente], de la Escuela de Música de Cañaveral. Gracias por escribirnos 😊

Me comentas que te interesa aprender piano. ¿Empiezas desde cero o ya has tocado algo? ¿Hay alguna canción que te gustaría aprender?

Te propongo una clase de prueba el [día y fecha] a las [hora]. Cuesta [importe] € y, si te inscribes, te descontamos ese importe del pago de la matrícula. ¿Te puedo confirmar para esa sesión?`,
      },
      llamada: {
        body: `ABRIR LA LLAMADA
Hola, [Nombre], soy [Remitente], de la Escuela de Música de Cañaveral. Te llamo por la consulta que nos enviaste sobre piano. ¿Tienes un par de minutos?

CONOCER SU OBJETIVO
¿La clase sería para ti o para otra persona? ¿Empezaría desde cero o ya ha tocado algo? ¿Qué le gustaría aprender?

PROPONER LA PRUEBA
Podemos ofrecerte una clase de prueba el [día y fecha] a las [hora]. Cuesta [importe] € y, si decides inscribirte, te descontamos ese importe del pago de la matrícula.

CERRAR
¿Puedes venir el [día y fecha] a las [hora]? Si le encaja, confirma su asistencia. Si necesita pensarlo, aclara sus dudas y acuerda cuándo os dará una respuesta sobre esa sesión.`,
      },
    },
  },
  canto: {
    activity: 'las clases de Canto',
    title: 'Canto',
    channels: {
      email: {
        subject: 'Info Canto - El Cañaveral',
        body: `Hola [Nombre],

Soy [Remitente], de la escuela Música de los Ríos en El Cañaveral. Gracias por ponerte en contacto a través del formulario de nuestra web para pedir información sobre las clases de canto.

¿Has cantado antes o te gustaría empezar desde cero? Si hay algún estilo o una canción que te haga ilusión cantar, cuéntame. Así podemos orientar la primera clase a lo que te gustaría trabajar.

En clase puedes aprender a respirar mejor al cantar, trabajar la afinación y ganar confianza con tu voz mientras practicas con canciones que te gusten.

Te propongo venir a una clase de prueba el [día y fecha] a las [hora]. La prueba cuesta [importe] €. Si decides inscribirte, ese importe se descontará del pago de la matrícula.

¿Me confirmas si puedes venir a esa sesión para reservarte una plaza?

Un saludo,
[Remitente]`,
      },
      whatsapp: {
        body: `Hola, [Nombre]. Soy [Remitente], de Música de los Ríos en El Cañaveral. Gracias por escribirnos por las clases de canto 😊

¿Has cantado antes o quieres empezar desde cero? ¿Hay alguna canción que te haga ilusión cantar?

Te propongo una clase de prueba el [día y fecha] a las [hora]. Cuesta [importe] € y, si te inscribes, te descontamos ese importe del pago de la matrícula. ¿Te reservo una plaza para esa sesión?`,
      },
      llamada: {
        body: `ABRIR LA LLAMADA
Hola, [Nombre], soy [Remitente], de Música de los Ríos en El Cañaveral. Te llamo por la consulta que nos enviaste sobre las clases de canto. ¿Te viene bien hablar un par de minutos?

CONOCER SU OBJETIVO
¿La clase sería para ti o para otra persona? ¿Has cantado antes? ¿Qué te gustaría conseguir con las clases? ¿Hay algún estilo o alguna canción que te haga ilusión cantar?

EXPLICAR LA CLASE
Comenta que en clase se puede trabajar la respiración, la afinación y la confianza con la voz a través de canciones que le gusten.

PROPONER LA PRUEBA
Te propongo venir el [día y fecha] a las [hora] a una clase de prueba. Cuesta [importe] € y, si decides inscribirte, te descontamos ese importe del pago de la matrícula.

CERRAR
¿Me confirmas si puedes venir a esa sesión para reservarte una plaza? Si necesita pensarlo, aclara sus dudas y acordad cuándo os dará una respuesta.`,
      },
    },
  },
  movimiento: {
    activity: 'Música y Movimiento (3–4 años)',
    title: 'Música y Movimiento · 3–4 años',
    channels: {
      email: {
        subject: 'Info Música y Movimiento - El Cañaveral',
        body: `Hola [Nombre],

Soy [Remitente], de la escuela Música de los Ríos en El Cañaveral. Gracias por ponerte en contacto a través del formulario de nuestra web pidiendo información sobre Música y Movimiento, la actividad para peques de 3 y 4 años.

Con nuestra profe Micaela, los peques descubren la música jugando. Cantan, se mueven y exploran sonidos y ritmos con el grupo. La idea es que se lo pasen bien mientras ganan confianza para expresarse y participar.

Al cantar juntos, moverse al ritmo de una canción o jugar con sonidos, también practican la escucha y aprenden a turnarse con sus compañeros. Micaela les anima a participar a su ritmo, así que cada peque puede ir soltándose poco a poco mientras disfruta de la música con el grupo.

A estas edades los peques entran solos a clase. Dentro les acompaña Micaela y comparten la actividad con sus compañeros.

Os propongo venir a una clase de prueba el miércoles [día] a las 18:00 para que vuestro peque pueda probar la actividad con el grupo.

¿Me confirmáis si podéis venir a esa sesión para reservaros una plaza para la prueba?

Un saludo,
[Remitente]`,
      },
      whatsapp: {
        body: `Hola, [Nombre]. Soy [Remitente], de Música de los Ríos en El Cañaveral. Gracias por preguntar por Música y Movimiento 😊

Es una actividad para peques de 3 y 4 años. Con la profe Micaela cantan, juegan, se mueven y descubren ritmos con sus compañeros. Los peques entran solos a clase y Micaela les acompaña durante la sesión.

Os propongo venir a probar el miércoles [día] a las 18:00. ¿Me confirmáis si podéis venir a esa sesión para reservaros una plaza?

Un saludo,
[Remitente]
https://musicadelosrios.com`,
      },
      llamada: {
        body: `ABRIR LA LLAMADA
Hola, [Nombre], soy [Remitente], de Música de los Ríos en El Cañaveral. Te llamo por tu consulta sobre Música y Movimiento. ¿Te viene bien hablar un momento?

CONOCER AL PEQUE
¿Tiene tres o cuatro años? ¿Qué le gusta hacer cuando suena música? ¿Ha participado antes en alguna actividad en grupo?

EXPLICAR LA CLASE
Con Micaela, los peques cantan, juegan, se mueven y exploran sonidos y ritmos con sus compañeros. Entran solos a clase y Micaela les acompaña durante la sesión.

PROPONER LA PRUEBA
Os propongo venir a una clase de prueba el miércoles [día] a las 18:00. ¿Me confirmáis si podéis venir a esa sesión para reservaros una plaza?

CERRAR
Si confirma, repite el día y la hora y reserva la plaza. Si necesita pensarlo, acordad cuándo os dará una respuesta sobre esa sesión.`,
      },
    },
  },
  bebes: {
    activity: 'Música para bebés',
    title: 'Música para bebés · 6 a 36 meses',
    channels: {
      email: {
        subject: 'Info Música para bebés - El Cañaveral',
        body: `Hola [Nombre],

Soy [Remitente], de la escuela Música de los Ríos en El Cañaveral. Gracias por ponerte en contacto a través del formulario de nuestra web pidiendo información sobre las clases de Música para bebés, dirigidas a peques de 6 a 36 meses.

En las sesiones, los bebés se familiarizan con la música escuchando melodías y ritmos variados, jugando y moviéndose a su ritmo. Los sonidos, las pausas y los gestos dejan espacio para que cada peque escuche, explore y responda a su manera.

Cada sesión dura 45 minutos y el bebé viene acompañado de un adulto de referencia. El adulto también participa en el juego y el movimiento, de modo que ambos compartís un rato de música juntos.

Os propongo venir a una clase de prueba el miércoles [día del mes] a las 16:30. Así podréis ver cómo funciona y disfrutar de la clase.

Solo necesitaré que me confirméis que venís para poder reservaros una plaza para la prueba, ya que las plazas son limitadas.

Si tienes alguna pregunta, estaré encantado de ayudarte.

Un saludo,
[Remitente]
https://musicadelosrios.com`,
      },
      whatsapp: {
        body: `Hola, [Nombre]. Soy [Remitente], de Música de los Ríos en El Cañaveral. Gracias por preguntar por Música para bebés 😊

Las clases son para peques de 6 a 36 meses. Son 45 minutos de melodías, ritmos, juego y movimiento. Cada bebé viene con un adulto que participa y disfruta de la música con él.

Os propongo venir a una clase de prueba el miércoles [día del mes] de [mes] a las 16:30. ¿Me confirmas si podéis venir?

Un saludo,
[Remitente]
https://musicadelosrios.com`,
      },
      llamada: {
        body: `ABRIR LA LLAMADA
Hola, [Nombre], soy [Remitente], de Música de los Ríos en El Cañaveral. Te llamo por tu consulta sobre Música para bebés. ¿Te viene bien hablar un momento?

PREGUNTAR
¿Cuántos meses tiene el peque? ¿Habéis probado alguna actividad musical juntos?

EXPLICAR LA CLASE
Las sesiones son para bebés de 6 a 36 meses. Duran 45 minutos y el peque viene con un adulto de referencia que participa con él. Compartimos melodías, ritmos, juego y movimiento para que cada bebé explore y responda a su ritmo.

PROPONER LA PRUEBA
Os propongo venir el miércoles [día del mes] de [mes] a las 16:30. ¿Podéis venir a esa sesión?

CERRAR
Si confirma, repite el día y la hora. Si necesita pensarlo, aclara sus dudas y acordad cuándo os dará una respuesta sobre esa sesión.`,
      },
    },
  },
};

function missedCallTemplate(instrument, channel) {
  return {
    ...guitarTemplates[channel],
    subject: channel === 'email' ? instrument.channels.email.subject : undefined,
    body: `Hola [Nombre],

Soy [Remitente], de la escuela Música de los Ríos en El Cañaveral.

He intentado llamarte porque recibimos tu consulta sobre ${instrument.activity}.

¿Cuándo te vendría mejor que te llamara?

Un saludo,
[Remitente]
https://musicadelosrios.com`,
  };
}

const channels = [...document.querySelectorAll('[data-channel]')];
const instrumentInput = document.querySelector('#template-instrument');
const demoUserRow = document.querySelector('#template-demo-user-row');
const demoUserInput = document.querySelector('#template-demo-user');
const subjectRow = document.querySelector('#template-subject-row');
const subjectInput = document.querySelector('#template-subject');
const bodyInput = document.querySelector('#template-body');
const copyButton = document.querySelector('#copy-template');
const statusMessage = document.querySelector('#template-status');
const missedCallButton = document.querySelector('#missed-call-template');
const scenarioLabel = document.querySelector('#template-scenario-label');
const drafts = new Map();
let activeChannel = 'email';
let activeInstrument = instrumentInput.value;
let sessionUser;
let missedCall = false;

function draftKey() {
  return JSON.stringify([sessionUser?.username, activeInstrument, activeChannel, missedCall]);
}

function saveDraft() {
  if (sessionUser) drafts.set(draftKey(), { subject: subjectInput.value, body: bodyInput.value });
}

function formatTemplateBody(body, channel, user) {
  const signedBody = body.replaceAll('[Remitente]', () => user?.displayName || '[Remitente]');
  if (channel !== 'email') return signedBody;

  const footer = '\nhttps://musicadelosrios.com';
  const hasFooter = signedBody.endsWith(footer);
  if (user?.username === 'armando' && hasFooter) return signedBody.slice(0, -footer.length);
  if (user?.username === 'humberto' && !hasFooter) return signedBody + footer;
  return signedBody;
}

function showTemplate(channel) {
  activeChannel = channel;
  const instrument = instruments[activeInstrument];
  const template = missedCall ? missedCallTemplate(instrument, channel)
    : { ...guitarTemplates[channel], ...instrument.channels[channel] };
  missedCallButton.setAttribute('aria-pressed', String(missedCall));
  scenarioLabel.textContent = missedCall ? 'NO CONTESTÓ A LA LLAMADA' : 'PRIMER CONTACTO · PROPUESTA DE CLASE DE PRUEBA';
  document.querySelector('#template-title').textContent = instrument.title;
  for (const button of channels) {
    button.setAttribute('aria-pressed', String(button.dataset.channel === channel));
  }
  subjectRow.hidden = !template.subject;
  const draft = drafts.get(draftKey());
  subjectInput.value = draft?.subject ?? template.subject ?? '';
  bodyInput.value = draft?.body ?? formatTemplateBody(template.body, channel, sessionUser);
  copyButton.textContent = template.copy;
  document.querySelector('#template-body-label').textContent = template.label;
  statusMessage.textContent = '';
  copyButton.disabled = !sessionUser;
}

for (const button of channels) {
  button.addEventListener('click', () => {
    if (button.dataset.channel === activeChannel) return;
    saveDraft();
    if (button.dataset.channel === 'llamada') missedCall = false;
    showTemplate(button.dataset.channel);
  });
}

missedCallButton.addEventListener('click', () => {
  saveDraft();
  missedCall = !missedCall;
  showTemplate(activeChannel === 'llamada' ? 'whatsapp' : activeChannel);
});

instrumentInput.addEventListener('change', () => {
  saveDraft();
  activeInstrument = instrumentInput.value;
  showTemplate(activeChannel);
});

async function loadSession(demoUsername) {
  const path = demoUsername ? '/auth/me?demoUsuario=' + encodeURIComponent(demoUsername) : '/auth/me';
  demoUserInput.disabled = true;
  try {
    const response = await fetch(path, { credentials: 'same-origin' });
    if (!response.ok) throw new Error('Sesión no disponible');
    const { user, preview } = await response.json();
    if (!user?.username || !user?.displayName) throw new Error('Sesión no disponible');
    saveDraft();
    sessionUser = user;
    demoUserRow.hidden = preview !== true;
    if (preview === true) demoUserInput.value = user.username;
    showTemplate(activeChannel);
  } catch {
    if (sessionUser) demoUserInput.value = sessionUser.username;
    statusMessage.textContent = 'No se pudo identificar la sesión para completar el remitente.';
  } finally {
    demoUserInput.disabled = false;
  }
}

demoUserInput.addEventListener('change', () => loadSession(demoUserInput.value));

copyButton.addEventListener('click', async () => {
  const text = activeChannel === 'email' && subjectInput.value.trim()
    ? 'Asunto: ' + subjectInput.value.trim() + '\n\n' + bodyInput.value
    : bodyInput.value;
  try {
    await navigator.clipboard.writeText(text);
    statusMessage.textContent = 'Copiado al portapapeles.';
  } catch {
    bodyInput.focus();
    bodyInput.select();
    statusMessage.textContent = 'El texto está seleccionado para copiarlo manualmente.';
  }
});

showTemplate(activeChannel);
loadSession();
