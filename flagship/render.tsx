import {renderToString} from 'react-dom/server'
import App from './App'
export const render=(path:string,archive?:string)=>renderToString(<App path={path} archive={archive}/>)
