import {hydrateRoot} from 'react-dom/client'
import App from './App'
const root=document.getElementById('root')!
hydrateRoot(root,<App path={root.dataset.route!} archive={root.querySelector('#main>.archive')?.innerHTML}/>)
