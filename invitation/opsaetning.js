/* Siden til den inviterede (N797): det ENE sted, der skal udfyldes før udgivelsen.
   appStore: appens adresse i App Store. Den er tom, til appen er i butikken, og så har knappen intet mål.
   kopiLink: "Åbner invitationen ikke?" med knappen "Kopiér linket". Tændes først, når feltet "Har du en invitation?"
   kan nås i appen.
   offentligNoegle er appens offentlige klientnøgle (sb_publishable_), den samme som ligger i den udsendte app. */
window.VigtaInvitation = {
  opslag: 'https://api.vigta.app/rest/v1/rpc/ff_invite_preview',
  offentligNoegle: 'sb_publishable_LiOJGe8GpYXqT8iVSZfS0A_Hj-0Ul2S',
  appStore: 'https://apps.apple.com/app/id6787775876',
  googlePlay: 'https://play.google.com/store/apps/details?id=dk.exekio.vigta',
  kopiLink: false
};
