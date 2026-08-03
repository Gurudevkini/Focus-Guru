import React, { useState, useMemo } from 'react';
import DashboardCard from '../components/DashboardCard';
import SectionHeader from '../components/SectionHeader';
import SessionHistoryTable from '../components/SessionHistoryTable';
import SessionHistoryFilters from '../components/SessionHistoryFilters';
import SessionHistoryCard from '../components/SessionHistoryCard';
import EmptyHistory from '../components/EmptyHistory';
import { useSessionHistory } from '../../../hooks/useSessionHistory';
import { Pagination } from 'antd';

const SessionHistory = () => {
  const { data: sessionHistoryData, loading } = useSessionHistory();

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Process data based on filters and sorting
  const processedData = useMemo(() => {
    let result = [...(sessionHistoryData || [])];

    // Search filter
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter(
        session => 
          session.category.toLowerCase().includes(lowerSearch) ||
          session.status.toLowerCase().includes(lowerSearch) ||
          session.date.includes(lowerSearch)
      );
    }

    // Category filter
    if (categoryFilter !== 'All') {
      result = result.filter(session => session.category === categoryFilter);
    }

    // Status filter
    if (statusFilter !== 'All') {
      result = result.filter(session => session.status === statusFilter);
    }

    // Sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.date) - new Date(a.date);
        case 'oldest':
          return new Date(a.date) - new Date(b.date);
        case 'longest':
          return b.durationMinutes - a.durationMinutes;
        case 'shortest':
          return a.durationMinutes - b.durationMinutes;
        case 'highestScore':
          return b.focusScore - a.focusScore;
        case 'lowestScore':
          return a.focusScore - b.focusScore;
        default:
          return 0;
      }
    });

    return result;
  }, [searchTerm, categoryFilter, statusFilter, sortBy, sessionHistoryData]);

  // Pagination for mobile cards (Table handles its own internally, but we'll sync state)
  const paginatedMobileData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return processedData.slice(startIndex, startIndex + pageSize);
  }, [processedData, currentPage, pageSize]);

  const handleTableChange = (pagination) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const handleMobilePaginationChange = (page, size) => {
    setCurrentPage(page);
    setPageSize(size);
  };

  if (loading) {
    return (
      <div className="mb-12">
        <SectionHeader title="Session History" subtitle="Recent focus sessions logged" />
        <DashboardCard className="w-full" loading={true}>
          <div className="h-[400px]"></div>
        </DashboardCard>
      </div>
    );
  }

  if (!sessionHistoryData || sessionHistoryData.length === 0) {
    return (
      <div className="mb-12">
        <SectionHeader title="Session History" subtitle="Recent focus sessions logged" />
        <EmptyHistory />
      </div>
    );
  }

  return (
    <div className="mb-12">
      <SectionHeader title="Session History" subtitle="Recent focus sessions logged" />
      
      <DashboardCard className="w-full">
        <SessionHistoryFilters 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        {processedData.length === 0 ? (
          <div className="py-12 text-center text-white/40">
            No sessions match your current filters.
          </div>
        ) : (
          <>
            {/* Desktop / Tablet Table */}
            <div className="hidden md:block">
              <SessionHistoryTable 
                data={processedData} 
                pagination={{ current: currentPage, pageSize, total: processedData.length }}
                onChange={handleTableChange}
              />
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden flex flex-col gap-4">
              {paginatedMobileData.map(session => (
                <SessionHistoryCard key={session.id} session={session} />
              ))}
              <div className="mt-4 flex justify-center">
                <Pagination 
                  current={currentPage} 
                  pageSize={pageSize} 
                  total={processedData.length} 
                  onChange={handleMobilePaginationChange}
                  className="custom-ant-pagination"
                  size="small"
                />
              </div>
            </div>
          </>
        )}
      </DashboardCard>
    </div>
  );
};

export default React.memo(SessionHistory);
