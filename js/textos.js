// Textos de la galería y del formulario, en ambos idiomas. Cambia solo lo que está entre comillas.
const TEXTOS={
es:{
  categorias:[
    {t:'Imagen empresarial turística',s:'Que quieran estar ahí antes de reservar.'},
    {t:'Bodas destino y pedidas de mano',s:'Un instante irrepetible, guardado para siempre.'},
    {t:'Artistas, vida nocturna y entretenimiento',s:'La noche de la que todos quieren ser parte.'}],
  sigue:'Sigue con',pausa:'Reproducir o pausar el video',verFoto:'Ver foto completa',
  form:{
    titulo1:'¿Qué te gustaría crear?',idea:'Tu idea, en pocas palabras',
    ideaEj:'Por ejemplo: un video que muestre mi hotel y me traiga más reservas.',
    necesitas:'¿Qué necesitas?',type:['Foto','Video','Foto y video'],
    titulo2:'¿Con quién tengo el gusto?',nombre:'Tu nombre',
    para:'El proyecto es para',who:['Empresa o marca','Artista','Proyecto personal'],
    cuando:'¿Cuándo y dónde sería?',opcional:'Opcional',cuandoEj:'Por ejemplo: marzo, en Valladolid',
    continuar:'Continuar',atras:'Atrás',enviar:'Enviar por WhatsApp',
    nota:'Se abrirá WhatsApp con tu mensaje listo. Yo te respondo personalmente.',
    falta:{idea:'Cuéntame tu idea, aunque sea en una línea.',type:'Elige si necesitas foto, video o ambos.',name:'Me falta tu nombre.',who:'Elige para quién es el proyecto.'},
    mensaje:d=>`Hola, Adrian. Soy ${d.nombre} y quiero cotizar un proyecto.\n\n*Mi idea:* ${d.idea}\n*Necesito:* ${d.tipo}\n*Es para:* ${d.para}\n*Cuándo y dónde:* ${d.cuando||'Por definir'}`
  }
},
en:{
  categorias:[
    {t:'Tourism and hospitality brands',s:'Make them want to be there before they book.'},
    {t:'Destination weddings and proposals',s:'A once-in-a-lifetime moment, kept forever.'},
    {t:'Artists, nightlife and entertainment',s:'The night everyone wants to be part of.'}],
  sigue:'Up next',pausa:'Play or pause the video',verFoto:'View full photo',
  form:{
    titulo1:'What would you like to create?',idea:'Your idea, in a few words',
    ideaEj:'For example: a video that shows off my hotel and brings in more bookings.',
    necesitas:'What do you need?',type:['Photo','Video','Photo and video'],
    titulo2:'Who do I have the pleasure of meeting?',nombre:'Your name',
    para:'This project is for',who:['Business or brand','Artist','Personal project'],
    cuando:'When and where?',opcional:'Optional',cuandoEj:'For example: March, in Valladolid',
    continuar:'Continue',atras:'Back',enviar:'Send on WhatsApp',
    nota:'WhatsApp will open with your message ready. I reply to every message personally.',
    falta:{idea:'Tell me your idea, even if it’s just one line.',type:'Choose photo, video or both.',name:'I still need your name.',who:'Choose who the project is for.'},
    mensaje:d=>`Hi Adrian, I'm ${d.nombre} and I'd like a quote for a project.\n\n*My idea:* ${d.idea}\n*I need:* ${d.tipo}\n*It's for:* ${d.para}\n*When and where:* ${d.cuando||'To be decided'}`
  }
}};
