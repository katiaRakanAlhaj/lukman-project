import i18next from "i18next";
import { useState } from "react";
import MilestoneCategory from "../features/Milestone/component/MilestoneCategory";
import MilestoneGrid from "../features/Milestone/component/MilestoneGrid";
import MilestoneSkeleton from "../features/Milestone/component/MilestoneSkeleton";
import {
  useFetchMilestoneCategory,
  useFetchMilestonePage,
  useFetchMilestones,
  useFetchMilestoneSearch,
} from "../features/Milestone/hook/useFetchMilestone";
import ErrorMessageNetwork from "../component/errorMessage/errorMessage";
import Loader from "../component/loader/loader";
import ScrollToTop from "../component/scrollToTop/ScrollToTop";
import { HelmetProvider } from "react-helmet-async";
import MetaHelmet from "../component/metaHelmet/metaHelmet";
import MilestonesPage from "../features/Milestone/component/MilestonesPage";

const Milestone = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopicId, setSelectedTopicId] = useState(null);

  const isSearching = searchQuery.trim() !== "";
  const isRTL = i18next.language === "ar";

  // ---- Categories ----
  const {
    data: milestoneCategoryData,
    isLoading: milestoneCategoryDataLoading,
    error: milestoneCategoryDataError,
  } = useFetchMilestoneCategory();

  // ---- Page description ----
  const {
    data: milestonePage,
    isLoading: milestonePageLoading,
    error: milestonePageError,
  } = useFetchMilestonePage();

  // ---- Resolve active category from its name ----
  const activeCategoryObj = (milestoneCategoryData?.data || []).find(
    (cat) => cat.name === activeCategory,
  );
  const activeCategoryId =
    activeCategory === "all" ? null : (activeCategoryObj?.id ?? null);

  // ---- Normal list (sends category_id, sort, topic_id) ----
  const {
    data: milestoneData,
    isLoading: milestoneDataLoading,
    error: milestoneDataError,
    isFetching: milestoneDataFetching,
  } = useFetchMilestones(
    activeCategoryId,
    sort,
    selectedTopicId,
    !milestoneCategoryDataLoading,
  );

  // ---- Search ----
  const {
    data: milestoneSearchData,
    isLoading: milestoneSearchLoading,
    error: milestoneSearchError,
    isFetching: milestoneSearchFetching,
  } = useFetchMilestoneSearch(searchQuery);

  // ---- Pick which data to render ----
  const displayedData = isSearching ? milestoneSearchData : milestoneData;
  const isFetching = isSearching
    ? milestoneSearchFetching || milestoneSearchLoading
    : milestoneDataFetching || milestoneDataLoading;

  // ---- Active category description ----
  const showCategoryDescription =
    !isSearching && activeCategory !== "all" && activeCategoryObj?.description;

  // ---- Page description (same row as the title, above the grid) ----
  const showPageDescription =
    !milestonePageLoading &&
    !milestonePageError &&
    milestonePage?.data?.description;

  // ---- Handlers ----
  const handleSearch = () => setSearchQuery(search.trim());

  const handleReset = () => {
    setActiveCategory("all");
    setSort("");
    setSearch("");
    setSearchQuery("");
    setSelectedTopicId(null);
  };

  const handleSetCategory = (cat) => {
    setSearch("");
    setSearchQuery("");
    setActiveCategory(cat);
    setSelectedTopicId(null);
  };

  const handleSetSort = (s) => {
    setSearch("");
    setSearchQuery("");
    setSort(s);
  };

  // ---- Only block the whole page on the very first load ----
  const isFirstLoad = milestoneCategoryDataLoading && !milestoneCategoryData;

  if (isFirstLoad) {
    return <Loader />;
  }

  if (
    milestoneCategoryDataError ||
    milestoneDataError ||
    milestoneSearchError
  ) {
    return <ErrorMessageNetwork />;
  }

  return (
    <div>
      <ScrollToTop />
      <HelmetProvider>
        <MetaHelmet title={"milestone"} description={"milestone"} />
      </HelmetProvider>

      <div className="container4 mx-auto lg:mt-[5.5rem] mt-[2.5rem]">
        {/* ---- Header row: title (3 cols) + description (9 cols), same columns as the grid below ---- */}
        <div className="grid lg:grid-cols-12 grid-cols-1 gap-x-[2rem] gap-y-[1rem] lg:items-center">
          <h1 className="lg:col-span-3 col-span-full text-[2rem] text-secondary font-bold">
            {i18next.t("Milestone.milestone")}
          </h1>

          {showPageDescription && (
            <div
              className="lg:col-span-9 col-span-full"
              dir={isRTL ? "rtl" : "ltr"}
            >
              <MilestonesPage milestonePage={milestonePage} />
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-12 grid-cols-1 mt-[2rem] gap-x-[2rem] lg:gap-y-0 gap-y-[2rem]">
          <MilestoneCategory
            milestoneCategoryData={milestoneCategoryData}
            activeCategory={activeCategory}
            setActiveCategory={handleSetCategory}
            sort={sort}
            setSort={handleSetSort}
            search={search}
            setSearch={setSearch}
            onSearch={handleSearch}
            onReset={handleReset}
            selectedTopicId={selectedTopicId}
            setSelectedTopicId={setSelectedTopicId}
          />

          <div className="lg:col-span-9 col-span-full">
            {isFetching ? (
              <MilestoneSkeleton
                cardsCount={6}
                showBanner={showCategoryDescription}
                isRTL={isRTL}
              />
            ) : (
              <>
                {showCategoryDescription && (
                  <div
                    className="category-desc-scroll mb-[2rem] relative py-[1rem] px-[1.5rem] rounded-2xl bg-white max-h-[16rem] overflow-y-auto scroll-smooth overscroll-contain"
                    style={{
                      boxShadow: "rgba(0, 0, 0, 0.25) 0px 0px 4px 0px",
                      scrollbarWidth: "thin",
                      scrollbarColor:
                        "var(--color-negative, #e63946) transparent",
                    }}
                    dir={isRTL ? "rtl" : "ltr"}
                  >
                    <div className="absolute w-[0.3rem] h-full bg-negative top-0 right-0" />
                    <h2 className="text-[1.5rem] font-bold text-secondary mb-[1rem]">
                      {activeCategoryObj.name}
                    </h2>
                    <div
                      className="text-lg text-[#666666] leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: activeCategoryObj.description,
                      }}
                    />
                  </div>
                )}

                <MilestoneGrid
                  milestoneData={displayedData}
                  milestoneCategoryData={milestoneCategoryData}
                  activeCategory={activeCategory}
                  sort={sort}
                  isFetching={false}
                  searchQuery={searchQuery}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Milestone;