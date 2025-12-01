import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux';
import { store } from './app/store.js';
import App from "./App.jsx"
import {
    createBrowserRouter,
    RouterProvider,
  } from "react-router-dom";

import StudentTable from './features/students/StudentTable.jsx';
import Home from './features/Auth/Home.jsx';
import Login from './features/Auth/Login.jsx';
import AddStudent from './features/students/AddStudent.jsx';
import UpdateStudent from './features/students/UpdateStudent.jsx';
import Profile from './features/Auth/Profile.jsx';
import View from './features/students/View.jsx';



;

  const router = createBrowserRouter([
         {
            path:"/home",
            element:<Home></Home>
         },
         {
            path:"/view",
            element:<View></View>
         },
         {
            path:"/login",
            element:<Login></Login>
         },
         {
            path:"/profile/:username",
            element:<Profile></Profile>
         },
         {
            path:"/",
            element:<App></App>,
         },
              {
                path:"/students",
                element:<StudentTable></StudentTable>
               },
               {
                 path:"/addStudent",
                 element:<AddStudent></AddStudent>
               },
               {
                  path:"/updateStudent/:id",
                  element:<UpdateStudent></UpdateStudent>
               },
               
       
    ]);

  createRoot(document.getElementById('root')).render(
    <Provider store={store}>
       <RouterProvider router={router}>
       </RouterProvider>
    </Provider>
     
 )