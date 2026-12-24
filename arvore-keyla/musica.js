let player;
window.onYouTubeIframeAPIReady = () => {
  player = new YT.Player('musica', {
    width: 200, height: 200, videoId: 'aAkMkVFwAoo',
    playerVars: { playsinline: 1 }
  });
};
window.tocar = () => player?.playVideo?.();
const api = document.createElement('script');
api.src = 'https://www.youtube.com/iframe_api';
document.head.append(api);
