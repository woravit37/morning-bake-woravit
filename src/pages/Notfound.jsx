import React from 'react'
import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'

const NotFound = () => {
  return (
     <MainLayout>
        <PageTitle title="Not Found" />
        <h1 className="text-center font-bold text-red-500 text-3xl">
            ไม่พบหน้าที่ต้องการ
        </h1>
    </MainLayout>
  )
}

export default NotFound