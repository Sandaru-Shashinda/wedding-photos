import { Routes } from '@angular/router';
import { adminAuthGuard } from './shared/admin-auth.guard';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () => import('./home/home.component').then((m) => m.HomeComponent),
	},
	{
		path: 'admin',
		loadComponent: () => import('./admin/admin.component').then((m) => m.AdminComponent),
	},
	{
		path: 'app',
		children: [
			{
				path: 'login',
				loadComponent: () =>
					import('./admin-portal/login/login.component').then((m) => m.LoginComponent),
			},
			{
				path: '',
				loadComponent: () =>
					import('./admin-portal/layout/admin-layout.component').then(
						(m) => m.AdminLayoutComponent
					),
				canActivate: [adminAuthGuard],
				children: [
					{
						path: 'dashboard',
						loadComponent: () =>
							import('./admin-portal/dashboard/dashboard.component').then(
								(m) => m.DashboardComponent
							),
					},
					{
						path: 'preshoot',
						loadComponent: () =>
							import('./admin-portal/preshoot/preshoot.component').then(
								(m) => m.PreshootComponent
							),
					},
					{
						path: 'guest-uploads',
						loadComponent: () =>
							import('./admin-portal/guest-uploads/guest-uploads.component').then(
								(m) => m.GuestUploadsComponent
							),
					},
					{
						path: '',
						redirectTo: 'dashboard',
						pathMatch: 'full',
					},
				],
			},
			{
				path: '',
				redirectTo: 'login',
				pathMatch: 'full',
			},
		],
	},
	{
		path: 'upload',
		loadComponent: () =>
			import('./upload-page/upload-page.component').then((m) => m.UploadPageComponent),
	},
	{
		path: 'slideshow',
		loadComponent: () =>
			import('./slideshow/slideshow.component').then((m) => m.SlideshowComponent),
	},
	{
		path: 'thank-you',
		loadComponent: () =>
			import('./thank-you/thank-you.component').then((m) => m.ThankYouComponent),
	},
	{
		path: '**',
		redirectTo: '',
	},
];
