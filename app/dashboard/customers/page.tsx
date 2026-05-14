'use client'
import React from 'react';
import { usePathname } from 'next/navigation';

const Page = () => {
    const path = usePathname();
    return (
        <div>
            Customers: {path}
        </div>
    );
};

export default Page;