import { Provider } from "react-redux"
import Body from "./components/Body"
import Header from "./components/Header"
import AppStore from "./utils/AppStore"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import MainContainer from "./components/MainContainer"
import WatchPage from "./components/WatchPage"


export default function App() {

  const appRouter = createBrowserRouter([
    {
      path:"/",
      element:(
        <>
          <Header />
          <Body/>
        </>
      ),
      children:[
        {
          path:"/",
          element : <MainContainer />
        },
        {
          path:"watch",
          element:<WatchPage/>
        },
      ]

    }])
    
  return (
    <Provider store = {AppStore}>
        <RouterProvider router={appRouter} />
    </Provider>
  )
    

  

 
}
