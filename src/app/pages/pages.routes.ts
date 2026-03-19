import { Routes } from "@angular/router";
import { MainLayoutComponent } from "../layout/main-layout/main-layout.component";
import { ReferralComponent } from "./referral/referral/referral.component";

export const pagesRoutes: Routes = [
    {path: '', component: MainLayoutComponent,
        children: [
            {path: '', redirectTo: 'home', pathMatch: 'full'},
            {path: 'home', loadComponent: () => import('./home/home.component').then(c=>c.HomeComponent)},
            {path: 'count', loadComponent: () => import('./count-down-time/count-down-time.component').then(c=>c.CountDownTimeComponent)},
            {path: 'buy', loadComponent: () => import('./buy-crypto/buy-crypto.component').then(c=>c.BuyCryptoComponent)},
            {path: 'referral', loadComponent: () => import('./referral/referral/referral.component').then(c=>c.ReferralComponent)},
            {path: 'referral/:id', loadComponent: () => import('./referral/referral/referral.component').then(c=>c.ReferralComponent)},
            {path: 'buyhistory', loadComponent: () => import('./buyhistory/buyhistory.component').then(c=>c.BuyhistoryComponent)},
            {path: 'terms-services', loadComponent: () => import('./terms/terms.component').then(c=>c.TermsComponent)},
            {path: 'privacy-policy', loadComponent: () => import('./privacy/privacy.component').then(c=>c.PrivacyComponent)},
            {path: 'faq', loadComponent: () => import('./faq/faq.component').then(c=>c.FaqComponent)},
        ]
    },
    {path: 'ganesha', loadComponent: () => import('./gods/ganesha/ganesha.component').then(c => c.GaneshaComponent)},
    {path: 'kubera', loadComponent: () => import('./gods/kubera/kubera.component').then(c => c.KuberaComponent)},
    {path: 'krishnan', loadComponent: () => import('./gods/krishnan/krishnan.component').then(c => c.KrishnanComponent)},
    {path: 'nandhi', loadComponent: () => import('./gods/nandhi/nandhi.component').then(c => c.NandhiComponent)},
    {path: 'ram', loadComponent: () => import('./gods/sri-ram/sri-ram.component').then(c => c.SriRamComponent)},
    {path: 'hanuman', loadComponent: () => import('./gods/hanuman/hanuman.component').then(c => c.HanumanComponent)},
]