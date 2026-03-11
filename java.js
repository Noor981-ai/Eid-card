/* ============================================================
   Eid Mubarak Card — java.js

   HOW IT WORKS:
   - User types a name → matched against the users list (case-insensitive)
   - Each user has a specific photo (their actual image file)
   - Matching user's card appears with their photo on FRONT (big ring)
     and on BACK (small ring beside their name)
   - Click "Flip Card" button OR click the card itself to flip
   - "New Name" goes back to entry screen
   - Unknown name shows a "not found" overlay
============================================================ */

// ── User data: name → photo file ─────────────────────────────
// For special users with 2 photos, add photo2 field
const USERS = [
  { name: 'hafsa',   photo: 'hafsa.jpg'   },
  { name: 'mahnoor', photo: 'mahnoor.jpg' },
  { name: 'abiha',   photo: 'abiha.jpg'   },
  { name: 'ahmad',   photo: 'ahmad.jpg'   },
  { name: 'habiba',  photo: 'habiba1.jpg', photo2: 'habiba2.jpg' }, // ← SPECIAL: 2 pics
];

// Track flip state
let isFlipped = false;

// ── Main function ─────────────────────────────────────────────
function showCard() {
  const raw   = document.getElementById('nameInput').value.trim();
  const lower = raw.toLowerCase();

  // Find matching user
  const user = USERS.find(u => u.name === lower);

  if (!user) {
    document.getElementById('notFound').style.display = 'flex';
    return;
  }

  // Capitalise display name
  const displayName = raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();

  const singleRing  = document.getElementById('userPhotoRing');
  const dualRow     = document.getElementById('dualPhotoRow');

  if (user.photo2) {
    // ── HABIBA SPECIAL: show 2 photos, hide single ring ──
    singleRing.style.display = 'none';
    dualRow.style.display    = 'flex';
    document.getElementById('habibaPic1').src = user.photo;
    document.getElementById('habibaPic2').src = user.photo2;
    // Back mini: show first photo
    document.getElementById('backMiniPhoto').src = user.photo;
  } else {
    // ── Normal user: single photo ──
    singleRing.style.display = 'flex';
    dualRow.style.display    = 'none';
    document.getElementById('userPhoto').src     = user.photo;
    document.getElementById('backMiniPhoto').src = user.photo;
  }

  // ── Names ──
  document.getElementById('userNameFront').textContent = displayName;
  document.getElementById('backUserName').textContent  = displayName;

  // ── Card label above card ──
  document.getElementById('cardLabel').textContent = '🌙 ' + displayName + "'s Eid Card";

  // Reset flip state
  isFlipped = false;
  document.getElementById('flipper').classList.remove('flipped');
  document.getElementById('flipBtn').textContent = '↻ Flip Card';

  // ── Switch pages ──
  document.getElementById('entryPage').style.display = 'none';
  const cardPage = document.getElementById('cardPage');
  cardPage.style.display = 'flex';
  cardPage.classList.add('pop-in');

  // Allow clicking the card itself to flip
  document.getElementById('flipContainer').onclick = flipCard;
}

// ── Flip ──────────────────────────────────────────────────────
function flipCard() {
  isFlipped = !isFlipped;
  document.getElementById('flipper').classList.toggle('flipped', isFlipped);
  document.getElementById('flipBtn').textContent = isFlipped ? '↺ Flip Back' : '↻ Flip Card';
}

// ── Go back to entry ──────────────────────────────────────────
function goBack() {
  // Hide not-found if showing
  document.getElementById('notFound').style.display = 'none';

  // Clear input
  document.getElementById('nameInput').value = '';

  // Reset flip
  isFlipped = false;
  document.getElementById('flipper').classList.remove('flipped');
  document.getElementById('flipBtn').textContent = '↻ Flip Card';

  // Switch pages
  document.getElementById('cardPage').style.display  = 'none';
  document.getElementById('cardPage').classList.remove('pop-in');
  document.getElementById('entryPage').style.display = 'flex';

  // Focus input
  setTimeout(() => document.getElementById('nameInput').focus(), 100);
}

// ── Allow Enter key ───────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('nameInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') showCard();
  });
  // Focus input on load
  document.getElementById('nameInput').focus();
});
