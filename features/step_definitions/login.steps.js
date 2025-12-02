const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

let emailSaisi;
let motDePasseSaisi;
let connexionOk = false;

Given(
  'un utilisateur existe avec l\'email {string} et le mot de passe {string}',
  function (email, mdp) {
    // Pour le TP on suppose juste que l'utilisateur existe
  }
);

Given('le formulaire de login est affiché', function () {
  // Rien à faire pour la démo
});

When('il saisit l\'email {string}', function (email) {
  emailSaisi = email;
});

When('il saisit le mot de passe {string}', function (mdp) {
  motDePasseSaisi = mdp;
});

When('il clique sur le bouton {string}', function (bouton) {
  // "Logique" de connexion très simple :
  if (emailSaisi === 'test@example.com' && motDePasseSaisi === 'Secret123') {
    connexionOk = true;
  } else {
    connexionOk = false;
  }
});

Then('il est connecté avec succès', function () {
  assert.strictEqual(connexionOk, true);
});

Then('il voit sa page d\'accueil', function () {
  // On ne vérifie rien ici pour la démo
});
