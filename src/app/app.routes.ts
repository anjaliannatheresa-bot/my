import { Routes } from '@angular/router';
import { Newyear } from './pages/newyear/newyear';
import { Product } from './product/product';
import { quiz2, } from './pages/quiz2/quiz2';
import { quiz1 } from './pages/quiz1/quiz1';
import { quiz3 } from './pages/quiz3/quiz3';
import { Result } from './pages/result/result';
import { quiz4 } from './pages/quiz4/quiz4';
import { date } from './pages/date/date';


export const routes: Routes = [
    
        {path:'quiz1',component:quiz1},{path:'',component:Product},{path:'quiz2',component:quiz2},
{path:'quiz3',component:quiz3},{path:'result',component:Result},{path:'quiz4',component:quiz4},{path:'date',component:date}
     ]