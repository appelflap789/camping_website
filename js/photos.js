const photos = [...document.querySelectorAll('.shots img')];
const viewer = document.querySelector('dialog');
let current = 0;
function show(index) {
  current = (index + photos.length) % photos.length;
  const image = viewer.querySelector('img');
  image.src = photos[current].src;
  image.alt = photos[current].alt;
}
photos.forEach((photo, index) => {
  photo.parentElement.onclick = event => {
    event.preventDefault();
    show(index);
    viewer.showModal();
  };
});
const [closePhoto, previousPhoto, nextPhoto] = viewer.querySelectorAll('button');
closePhoto.onclick = () => viewer.close();
previousPhoto.onclick = () => show(current - 1);
nextPhoto.onclick = () => show(current + 1);
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') previousPhoto.click();
  if (event.key === 'ArrowRight') nextPhoto.click();
};
