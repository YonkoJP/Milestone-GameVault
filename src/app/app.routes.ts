import { Routes } from '@angular/router';
import { GameDetailsComponent } from './components/game-details/game-details.component';
import { GameFormComponent } from './components/game-form/game-form.component';
import { GameListComponent } from './components/game-list/game-list.component';
import { HomeComponent } from './components/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'GameVault | Home' },
  { path: 'games', component: GameListComponent, title: 'GameVault | Games' },
  { path: 'games/new', component: GameFormComponent, title: 'GameVault | Add Game' },
  { path: 'games/edit/:id', component: GameFormComponent, title: 'GameVault | Edit Game' },
  { path: 'games/:id', component: GameDetailsComponent, title: 'GameVault | Game Details' },
  { path: '**', redirectTo: '' }
];
