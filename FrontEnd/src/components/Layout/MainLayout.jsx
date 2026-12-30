import React, { Fragment } from 'react'
import { Routes ,Route} from 'react-router-dom'
import Layout from './Layout'
import LoggedInLayout from './LoggedInLayout'

const MainLayout = () => {
  return (
    <>
    <Routes>

        <Route path='/layout' element={<Layout/>}></Route>
        <Route path='/loggedincustomerlayout' element={<LoggedInLayout/>}></Route>

    </Routes>
    </>
  )
}

export default MainLayout
