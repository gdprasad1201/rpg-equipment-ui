import { FilterTabs } from "@/components/FilterTabs";
import { ItemCard } from "@/components/ItemCard";
import { useEffect, useMemo, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const PAGE_SIZE = 8;

function chunkItems(items, size) {
  const chunks = [];

  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }

  return chunks;
}

export function InventoryPanel({
  activeFilter,
  filteredItems,
  onEquipItem,
  onFilterChange,
  onHoverEnd,
  onHoverStart,
  onSelectItem,
  previewItem,
}) {
  const swiperRef = useRef(null);
  const targetPageRef = useRef(0);
  const [currentPage, setCurrentPage] = useState(0);

  const itemPages = useMemo(
    () => chunkItems(filteredItems, PAGE_SIZE),
    [filteredItems],
  );

  useEffect(() => {
    const swiperInstance = swiperRef.current;
    if (!swiperInstance) {
      return;
    }

    targetPageRef.current = 0;
    swiperInstance.slideTo(0, 0);
  }, [activeFilter]);

  useEffect(() => {
    const swiperInstance = swiperRef.current;
    if (!swiperInstance) {
      return;
    }

    const lastPageIndex = Math.max(itemPages.length - 1, 0);
    const targetPage = Math.min(targetPageRef.current, lastPageIndex);

    if (swiperInstance.activeIndex !== targetPage) {
      swiperInstance.slideTo(targetPage, 0);
    }

    setCurrentPage(targetPage);
  }, [itemPages]);

  return (
    <section className="panel" aria-label="Inventory panel">
      <h2 className="panel-header">Inventory</h2>
      <div className="panel-content">
        <FilterTabs
          activeFilter={activeFilter}
          onFilterChange={onFilterChange}
        />
        {filteredItems.length === 0 ? (
          <p className="empty-state">No items available for this filter.</p>
        ) : (
          <>
            <Swiper
              aria-label="Inventory pages"
              className="inventory-swiper"
              onSlideChange={(swiperInstance) => {
                const page = swiperInstance.activeIndex;
                targetPageRef.current = page;
                setCurrentPage(page);
              }}
              onSwiper={(swiperInstance) => {
                swiperRef.current = swiperInstance;
                const page = swiperInstance.activeIndex;
                targetPageRef.current = page;
                setCurrentPage(page);
              }}
              slidesPerView={1}
              spaceBetween={12}
            >
              {itemPages.map((pageItems, pageIndex) => (
                <SwiperSlide key={`inventory-page-${pageIndex}`}>
                  <div className="inventory-grid">
                    {pageItems.map((item) => (
                      <ItemCard
                        isEquipped={activeFilter === "equipped"}
                        isSelected={previewItem?.id === item.id}
                        item={item}
                        key={item.id}
                        onEquip={onEquipItem}
                        onHoverEnd={onHoverEnd}
                        onHoverStart={onHoverStart}
                        onSelect={onSelectItem}
                      />
                    ))}
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            {itemPages.length > 1 ? (
              <div className="pagination-controls" aria-label="Inventory pages">
                <button
                  className="page-btn"
                  disabled={currentPage === 0}
                  onClick={() => swiperRef.current?.slidePrev()}
                  type="button"
                >
                  Previous
                </button>
                <div className="page-center">
                  <p className="page-indicator">
                    Page {currentPage + 1} of {itemPages.length}
                  </p>
                  <div className="page-dots" aria-hidden="true">
                    {itemPages.map((_, pageIndex) => (
                      <button
                        aria-label={`Go to page ${pageIndex + 1}`}
                        className={`page-dot ${currentPage === pageIndex ? "active" : ""}`}
                        key={`page-dot-${pageIndex}`}
                        onClick={() => swiperRef.current?.slideTo(pageIndex)}
                        type="button"
                      />
                    ))}
                  </div>
                </div>
                <button
                  className="page-btn"
                  disabled={currentPage === itemPages.length - 1}
                  onClick={() => swiperRef.current?.slideNext()}
                  type="button"
                >
                  Next
                </button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}
