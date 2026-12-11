import React from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import { usePageTitle } from '../usePageTitle';

const NotFound: React.FC = () => {
    usePageTitle('Page not found');
    return (
        <PageLayout title="Page not found" description="This page doesn't exist. It may have moved.">
            <Link to="/" className="btn-primary">Back to home</Link>
        </PageLayout>
    );
};

export default NotFound;
