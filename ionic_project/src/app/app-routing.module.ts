import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'landing-page',
    pathMatch: 'full' //manda direto para o login
  },
  {
    path: 'login',
    loadComponent: () => import('./page/login/login.page').then(m => m.LoginPage)
  },
  {
    path: 'cadastro',
    loadComponent: () => import('./page/cadastro/cadastro.page').then(m => m.CadastroPage)
  },
  {
    path: 'landing-page',
    loadComponent: () => import('./page/landing-page/landing-page').then(m => m.LandingPage)
  },
  {
    path: 'detalhes/:id',
    loadComponent: () => import('./page/detalhes/detalhes.page').then(m => m.DetalhesPage)
  }
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
