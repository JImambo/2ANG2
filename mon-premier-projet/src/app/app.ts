import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="app-container">
      <header class="app-header">
        <h1>🎯 Angular Demo Application</h1>
        <p>Collection d'exemples interactifs</p>
      </header>

      <div class="sections-grid">
        <!-- Section 1: Salutation -->
        <section class="card">
          <div class="card-header">
            <h2>👋 Salutation</h2>
          </div>
          <div class="card-body">
            <h3>Bonjour {{ prenomSalut + ' habitant à ' + ville }} !</h3>
            <p>Tu as {{ ageSalut }} ans.</p>
          </div>
        </section>

        <!-- Section 2: Compteur -->
        <section class="card">
          <div class="card-header">
            <h2>🔢 Compteur</h2>
          </div>
          <div class="card-body">
            <div class="compteur-display">{{ compteur }}</div>
            <div class="buttons">
              <button class="btn btn-success" (click)="augmenter()">+1</button>
              <button class="btn btn-info" (click)="compteur = compteur + 5">+5</button>
              <button class="btn btn-warning" (click)="diminuer()">-1</button>
              <button class="btn btn-danger" (click)="resetCompteur()">Reset</button>
              <button class="btn btn-purple" (click)="compteur = compteur * 2">×2</button>
            </div>
            @if (compteur > 10) {
              <div class="alert alert-success">🎉 Bravo, tu as dépassé 10 !</div>
            }
          </div>
        </section>

        <!-- Section 3: Formulaire Nom/Prénom -->
        <section class="card">
          <div class="card-header">
            <h2>✍️ Formulaire</h2>
          </div>
          <div class="card-body">
            <h3>Salut {{ nom }} {{ prenom }} !</h3>
            <div class="form-group">
              <input 
                [(ngModel)]="nom" 
                placeholder="Tape ton nom"
                class="input-field"
              >
            </div>
            <div class="form-group">
              <input 
                [(ngModel)]="prenom" 
                placeholder="Tape ton prénom"
                class="input-field"
              >
            </div>
          </div>
        </section>

        <!-- Section 4: Afficher/Cacher -->
        <section class="card">
          <div class="card-header">
            <h2>👁️ Visibilité</h2>
          </div>
          <div class="card-body">
            <button class="btn btn-primary" (click)="afficher = !afficher">
              {{ afficher ? 'Cacher' : 'Afficher' }}
            </button>
            @if (afficher) {
              <div class="alert alert-info">🎉 Je suis visible !</div>
            } @else {
              <div class="alert alert-secondary">👻 Je suis caché...</div>
            }
          </div>
        </section>

        <!-- Section 5: Liste de Courses -->
        <section class="card">
          <div class="card-header">
            <h2>🛒 Liste de Courses</h2>
          </div>
          <div class="card-body">
            <ul class="simple-list">
              @for (article of articles; track article; let i = $index) {
                <li>{{ i + 1 }}. {{ article }}</li>
              }
            </ul>
          </div>
        </section>

        <!-- Section 6: Liste de Personnes -->
        <section class="card">
          <div class="card-header">
            <h2>👥 Liste de Personnes</h2>
          </div>
          <div class="card-body">
            <div class="persons-list">
              @for (prenomPers of prenoms; track prenomPers; let i = $index) {
                <div class="person-item">{{ i + 1 }}. {{ prenomPers }}</div>
              }
            </div>
          </div>
        </section>

        <!-- Section 7: Todo List (Prend toute la largeur) -->
        <section class="card card-full">
          <div class="card-header">
            <h2>✅ Todo List</h2>
            <span class="badge">{{ taches.length }} tâche{{ taches.length > 1 ? 's' : '' }}</span>
          </div>
          <div class="card-body">
            <div class="input-group">
              <input
                [(ngModel)]="nouvelleTache"
                placeholder="New task"
                (keyup.enter)="ajouter()"
                class="input-field"
              >
              <button (click)="ajouter()" class="btn btn-primary">
                Ajouter
              </button>
              <button
                (click)="toutEffacer()"
                [disabled]="taches.length === 0"
                class="btn btn-secondary"
              >
                Tout effacer
              </button>
            </div>

            @if (taches.length === 0) {
              <div class="empty-state">
                <p>📝 No Task</p>
                <p class="empty-subtitle">Add your first task above</p>
              </div>
            }

            <ul class="task-list">
              @for (tache of taches; track $index) {
                <li class="task-item">
                  <span class="task-text">{{ tache }}</span>
                  <button (click)="supprimer($index)" class="btn-delete">
                    Supprimer
                  </button>
                </li>
              }
            </ul>
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [`
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    .app-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #bcc4c9 0%, #ffb7d9 100%);
      padding: 20px;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .app-header {
      text-align: center;
      color: white;
      margin-bottom: 40px;
      padding: 30px 20px;
    }

    .app-header h1 {
      font-size: 2.5rem;
      margin-bottom: 10px;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
    }

    .app-header p {
      font-size: 1.1rem;
      opacity: 0.9;
    }

    .sections-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 25px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .card {
      background: white;
      border-radius: 16px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
      overflow: hidden;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .card:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
    }

    .card-full {
      grid-column: 1 / -1;
    }

    .card-header {
      background: linear-gradient(135deg, #bcc4c9 0%, #ffb7d9 100%);
      color: white;
      padding: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .card-header h2 {
      font-size: 1.3rem;
      font-weight: 600;
    }

    .badge {
      background: #95a5a6;
      padding: 5px 12px;
      border-radius: 20px;
      font-size: 0.9rem;
    }

    .card-body {
      padding: 25px;
    }

    .form-group {
      margin-bottom: 15px;
    }

    .input-field {
      width: 100%;
      padding: 12px 16px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
      transition: all 0.3s ease;
    }

    .input-field:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .compteur-display {
      font-size: 3rem;
      font-weight: bold;
      text-align: center;
      color: #667eea;
      margin: 20px 0;
      padding: 20px;
      background: #f8f9fa;
      border-radius: 12px;
    }

    .buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      justify-content: center;
      margin: 20px 0;
    }

    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      color: white;
    }

    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    .btn-primary {
      background: #667eea;
    }

    .btn-secondary {
      background: #95a5a6;
    }

    .btn-secondary:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      transform: none;
    }

    .btn-success {
      background: #4CAF50;
    }

    .btn-info {
      background: #17a2b8;
    }

    .btn-warning {
      background: #ffc107;
      color: #333;
    }

    .btn-danger {
      background: #dc3545;
    }

    .btn-purple {
      background: #764ba2;
    }

    .alert {
      padding: 15px;
      border-radius: 8px;
      margin-top: 15px;
      text-align: center;
      font-weight: 500;
    }

    .alert-success {
      background: #d4edda;
      color: #155724;
    }

    .alert-info {
      background: #d1ecf1;
      color: #0c5460;
    }

    .alert-secondary {
      background: #e2e3e5;
      color: #383d41;
    }

    .simple-list {
      list-style: none;
      padding: 0;
    }

    .simple-list li {
      padding: 10px 15px;
      margin-bottom: 8px;
      background: #f8f9fa;
      border-radius: 8px;
      border-left: 4px solid ;
    }

    .persons-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .person-item {
      padding: 12px 15px;
      background: linear-gradient(135deg, #bcc4c9 0%, #ffb7d9 100%);
      color: white;
      border-radius: 8px;
      font-weight: 500;
    }

    .input-group {
      display: flex;
      gap: 10px;
      margin-bottom: 25px;
      flex-wrap: wrap;
    }

    .input-group .input-field {
      flex: 1;
      min-width: 200px;
    }

    .empty-state {
      text-align: center;
      padding: 40px 20px;
      color: #95a5a6;
    }

    .empty-state p:first-child {
      font-size: 1.2rem;
      margin-bottom: 8px;
    }

    .empty-subtitle {
      font-size: 0.9rem;
    }

    .task-list {
      list-style: none;
    }

    .task-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 20px;
      margin-bottom: 10px;
      background: #f8f9fa;
      border-radius: 8px;
      border-left: 4px solid #ffb7d9;
      transition: all 0.3s ease;
    }

    .task-item:hover {
      background: #e9ecef;
      transform: translateX(5px);
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .task-text {
      color: #2c3e50;
      font-size: 1rem;
      flex: 1;
    }

    .btn-delete {
      padding: 8px 16px;
      background: #e74c3c;
      color: white;
      border: none;
      border-radius: 6px;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-delete:hover {
      background: #c0392b;
      transform: scale(1.05);
    }

    @media (max-width: 768px) {
      .sections-grid {
        grid-template-columns: 1fr;
      }

      .app-header h1 {
        font-size: 2rem;
      }

      .input-group {
        flex-direction: column;
      }

      .input-group .btn {
        width: 100%;
      }
    }
  `]
})
export class AppComponent {
  // Section 1: Salutation
  prenomSalut = 'Jonathan';
  ageSalut = 25;
  ville = 'Ans';

  // Section 2: Compteur
  compteur = 0;

  augmenter() {
    this.compteur++;
  }

  diminuer() {
    this.compteur--;
  }

  resetCompteur() {
    this.compteur = 0;
  }

  // Section 3: Formulaire
  nom = '';
  prenom = '';

  // Section 4: Afficher/Cacher
  afficher = true;

  // Section 5: Liste de courses
  articles = ['Pommes', 'Pain', 'Lait', 'Chocolat', 'Café'];

  // Section 6: Liste de personnes
  prenoms = ['Jonathan', 'Joseph', 'Alphonse', 'Eliel'];

  // Section 7: Todo List
  nouvelleTache = '';
  taches: string[] = [];

  ajouter() {
    const tache = this.nouvelleTache.trim();
    if (tache !== '') {
      this.taches.push(tache);
      this.nouvelleTache = '';
    }
  }

  supprimer(index: number) {
    this.taches.splice(index, 1);
  }

  toutEffacer() {
    if (confirm('Êtes-vous sûr de vouloir supprimer toutes les tâches ?')) {
      this.taches = [];
    }
  }
}