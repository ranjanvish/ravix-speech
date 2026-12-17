(() => {
  if (window.__ravixAudioHookInstalled) return;
  window.__ravixAudioHookInstalled = true;
  const origCreate = URL.createObjectURL;
  URL.createObjectURL = function(blob) {
    const url = origCreate.call(URL, blob);
    try {
      if (blob instanceof Blob && blob.type.startsWith('audio/') && blob.size > 50000) {
        const reader = new FileReader();
        reader.onloadend = () => {
          window.postMessage({
            type: '__RAVIX_AUDIO_DATA__',
            url: url,
            base64: reader.result ? reader.result.split(',')[1] : null,
            size: blob.size
          }, location.origin);
        };
        reader.readAsDataURL(blob);
      }
    } catch(e) {}
    return url;
  };
  console.log('[RAVIX Hook] URL.createObjectURL master audio interceptor active.');
})();
