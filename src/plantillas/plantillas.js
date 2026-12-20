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
  guitarra: { title: 'Guitarra de iniciación · Adultos', channels: guitarTemplates },
  piano: {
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
};

const channels = [...document.querySelectorAll('[data-channel]')];
const instrumentInput = document.querySelector('#template-instrument');
const demoUserRow = document.querySelector('#template-demo-user-row');
const demoUserInput = document.querySelector('#template-demo-user');
const subjectRow = document.querySelector('#template-subject-row');
const subjectInput = document.querySelector('#template-subject');
const bodyInput = document.querySelector('#template-body');
const copyButton = document.querySelector('#copy-template');
const statusMessage = document.querySelector('#template-status');
const drafts = new Map();
let activeChannel = 'email';
let activeInstrument = instrumentInput.value;
let sessionUser;

function draftKey() {
  return JSON.stringify([sessionUser?.username, activeInstrument, activeChannel]);
}

function saveDraft() {
  if (sessionUser) drafts.set(draftKey(), { subject: subjectInput.value, body: bodyInput.value });
}

function showTemplate(channel) {
  activeChannel = channel;
  const instrument = instruments[activeInstrument];
  const template = { ...guitarTemplates[channel], ...instrument.channels[channel] };
  document.querySelector('#template-title').textContent = instrument.title;
  for (const button of channels) {
    button.setAttribute('aria-pressed', String(button.dataset.channel === channel));
  }
  subjectRow.hidden = !template.subject;
  const draft = drafts.get(draftKey());
  subjectInput.value = draft?.subject ?? template.subject ?? '';
  bodyInput.value = draft?.body ?? template.body.replaceAll('[Remitente]', () => sessionUser?.displayName || '[Remitente]');
  copyButton.textContent = template.copy;
  document.querySelector('#template-body-label').textContent = template.label;
  statusMessage.textContent = '';
  copyButton.disabled = !sessionUser;
}

for (const button of channels) {
  button.addEventListener('click', () => {
    if (button.dataset.channel === activeChannel) return;
    saveDraft();
    showTemplate(button.dataset.channel);
  });
}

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
