import { DateTime } from 'luxon';
import Modal from 'bootstrap/js/dist/modal';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';

const hh = document.getElementById('hh');
setInterval(() => {
  hh.textContent = DateTime
    .local()
    .setLocale('ru')
    .toFormat('dd.LL.y HH:mm:ss');
}, 1000);
const modalElement = document.getElementById('timeModal');
const timeModal = new Modal(modalElement);
document.getElementById('openModal').addEventListener('click', () => {
  timeModal.show();
});
document.getElementById('closeX').addEventListener('click', () => {
  timeModal.hide();
});
document.getElementById('closeButton').addEventListener('click', () => {
  timeModal.hide();
});