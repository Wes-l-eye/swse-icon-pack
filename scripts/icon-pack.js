// The pictures are part of the SWSE system since 14.7.0, so all this module still does is say that it can go.
Hooks.once('ready', () => {
  if (!game.user.isGM) return;
  const builtIn = !foundry.utils.isNewerVersion('14.7.0', game.system.version);
  ui.notifications.info(builtIn
    ? 'The SWSE Icon Pack is built into the SWSE system now. You can turn this module off and uninstall it; your pictures stay.'
    : 'The SWSE Icon Pack is built into SWSE 14.7.0. Update the system first, then you can uninstall this module.');
});
