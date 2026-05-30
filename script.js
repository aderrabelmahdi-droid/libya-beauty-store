const orderForm = document.getElementById('orderForm');
const showOfferButton = document.getElementById('showOfferButton');
const popupOverlay = document.getElementById('popupOverlay');
const closePopup = document.getElementById('closePopup');
const stickyCta = document.getElementById('stickyCta');
const toastMessage = document.getElementById('toastMessage');
const orderFeedback = document.getElementById('orderFeedback');
let popupShown = false;

const libyaPhonePattern = /^(09\d{8})$/;

function showToast(message) {
  toastMessage.textContent = message;
  toastMessage.classList.add('show');
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toastMessage.classList.remove('show'), 2800);
}

function openPopup() {
  if (popupShown) return;
  popupShown = true;
  popupOverlay.classList.remove('hidden');
}

function closeOverlay() {
  popupOverlay.classList.add('hidden');
}

showOfferButton?.addEventListener('click', () => {
  openPopup();
});

closePopup?.addEventListener('click', closeOverlay);
popupOverlay?.addEventListener('click', event => {
  if (event.target === popupOverlay) {
    closeOverlay();
  }
});

orderForm?.addEventListener('submit', event => {
  event.preventDefault();
  const fullName = document.getElementById('fullName').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const city = document.getElementById('city').value.trim();
  const address = document.getElementById('address').value.trim();

  if (!fullName) {
    showToast('عفاك اكتب الاسم الكامل.');
    document.getElementById('fullName').focus();
    return;
  }

  if (!libyaPhonePattern.test(phone)) {
    showToast('دخل رقم هاتف ليبي صحيح يبدأ بـ 09.');
    document.getElementById('phone').focus();
    return;
  }

  if (!city) {
    showToast('عفاك اكتب المدينة.');
    document.getElementById('city').focus();
    return;
  }

  if (!address) {
    showToast('عفاك اكتب عنوان التوصيل.');
    document.getElementById('address').focus();
    return;
  }

  const confirmationMessage = `تم استلام طلبك يا ${fullName}! سيتم تأكيد التوصيل على الرقم ${phone} خلال دقائق.`;
  orderFeedback.textContent = confirmationMessage;
  showToast('طلبك جاهز! فريقنا سيعاود الاتصال بك قريباً.');
  orderForm.reset();
  window.location.hash = '#orderSection';
});

function handleExitIntent(event) {
  if (event.clientY < 10) {
    openPopup();
    document.removeEventListener('mouseout', handleExitIntent);
  }
}

function handleScroll() {
  stickyCta.classList.toggle('hidden', window.scrollY < 520);
}

window.addEventListener('scroll', handleScroll);
window.addEventListener('mouseout', handleExitIntent);
setTimeout(() => openPopup(), 24000);
setTimeout(() => {
  if (!popupShown) openPopup();
}, 38000);

handleScroll();
