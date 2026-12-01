import { Routes } from '@angular/router';
import { ConferenceList } from './components/conference-list/conference-list';
import { FriendList } from './components/friend-list/friend-list';
import { Profile } from './components/profile/profile';
import { Notifications } from './components/notifications/notifications';
import { ErrorPage } from './components/error-page/error-page';


export const routes: Routes = [
    {path:'conflist', component:ConferenceList},
    {path:'friends',component:FriendList},
    {path:'notif',component:Notifications},
    {path:'profile',component:Profile},
    {path:'**',component:ErrorPage}

];
