import Navbar from './Navbar/navbar'
import { Outlet } from "react-router-dom";
import { Provider } from 'react-redux';
import store from './Navbar/Redux/redux';

export default function Layout() {
    return (
        <Provider store={store}>
            <Navbar />
            <Outlet />
        </Provider>
    );
}
