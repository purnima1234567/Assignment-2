import LeftSidebar from '@/components/news/LeftSidebar';
import NewsCard from '@/components/news/NewsCard';
import RightSidebar from '@/components/news/RightSidebar';
import { getCategories, getNewsByCategoriesId } from '@/lib/data';
import { nextDay } from 'date-fns/fp';
import React from 'react';



const NewsCategoryPage = async ({ params }) => {
    const { id } = await params;
    console.log(id, "paramsRes");


    const categories = await getCategories();
    const newsRes = await getNewsByCategoriesId(id);
    const news = newsRes.data;

    return (
        <div className="container mx-auto grid grid-cols-12 gap-4 my-[60px]">

            <div className="col-span-3">
                <LeftSidebar categories={categories} activeId={id} />
            </div>



            <div className="col-span-6">
                <h2 className='font-bold text-lg'>News by category</h2>
                <div className="space-y-4 mt-6">
                    {news.length > 0? news.map((n) => {
                        return (

                        <NewsCard 
                          key={n._id} news={n} 
                        ></NewsCard>

                      );
                    }) : <h2 className='font-bold text-4xl text-center my-7'>No news found</h2>}
                </div>
            </div>




            <div className="col-span-3">
                <RightSidebar />
            </div>



        </div>
    );
};

export default NewsCategoryPage;