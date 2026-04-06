import { useMemo, useState } from "react";

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export function usePagination(items, pageSize = 8) {
  const [pageState, setPageState] = useState(() => ({ page: 0, items }));

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(items.length / pageSize)),
    [items.length, pageSize],
  );

  const currentPage =
    pageState.items === items ? clamp(pageState.page, 0, totalPages - 1) : 0;

  const paginatedItems = useMemo(() => {
    const startIndex = currentPage * pageSize;
    return items.slice(startIndex, startIndex + pageSize);
  }, [currentPage, items, pageSize]);

  const goToNextPage = () => {
    setPageState({
      page: clamp(currentPage + 1, 0, totalPages - 1),
      items,
    });
  };

  const goToPreviousPage = () => {
    setPageState({
      page: clamp(currentPage - 1, 0, totalPages - 1),
      items,
    });
  };

  const resetPage = () => {
    setPageState({ page: 0, items });
  };

  return {
    paginatedItems,
    currentPage,
    totalPages,
    goToNextPage,
    goToPreviousPage,
    resetPage,
  };
}
