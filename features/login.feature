Feature: Connexion utilisateur
  En tant qu’utilisateur enregistré
  Je veux me connecter avec mon email et mon mot de passe
  Afin d’accéder à mon espace personnel

  Scenario: Connexion avec identifiants valides
    Given un utilisateur existe avec l'email "test@example.com" et le mot de passe "Secret123"
    And le formulaire de login est affiché
    When il saisit l'email "test@example.com"
    And il saisit le mot de passe "Secret123"
    And il clique sur le bouton "Se connecter"
    Then il est connecté avec succès
    And il voit sa page d'accueil
