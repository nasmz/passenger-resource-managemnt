import { Routes } from '@angular/router';
import { DashboardPageComponent } from './component/dashboard-page/dashboard-page.component';
// import { LoginPageComponent } from './component/login-page/login-page.component';
import { PassengerListComponent } from './component/passenger/passenger-list/passenger-list.component';
import { PassengerFormComponent } from './component/passenger/passenger-form/passenger-form.component';
import { MembershipListComponent } from './component/membership/membership-list/membership-list.component';
import { ResourcePageComponent } from './component/resources/resource-page/resource-page.component';
import { ReportUsagePageComponent } from './component/report-usage-page/report-usage-page.component';
import { ResourceUsageComponent } from './component/resource-usage/resource-usage/resource-usage.component';
import { ResourceUsageFormComponent } from './component/resource-usage/resource-usage-form/resource-usage-form.component';
import { PassengerViewComponent } from './component/passenger/passenger-view/passenger-view.component';

export const routes: Routes = [
    {
        path:'dashboard',
        component:DashboardPageComponent
    },
    {
        path:'passenger',
        component:PassengerListComponent
    },
    {
        path:'passenger/add',
        component:PassengerFormComponent
    },
    {
        path:'passenger/edit/:id',
        component:PassengerFormComponent
    },
    {
        path:'membership-list',
        component:MembershipListComponent
    },
    {
        path:'resource',
        component:ResourcePageComponent
    },
    {
        path:'resource-usage',
        component:ResourceUsageComponent
    },
    {
        path:'reports',
        component:ReportUsagePageComponent
    },
    {
        path:'usage-resource/add',
        component:ResourceUsageFormComponent
    },
    {
        path:'usage-resource/edit/:id',
        component:ResourceUsageFormComponent
    },
    {
        path:'passenger-view/:id',
        component:PassengerViewComponent
    }
];
