import DOMPurify from "dompurify";
const MilestonesPage = ({ milestonePage }) => {
  return (
    <div>
      <p
        dangerouslySetInnerHTML={{
          __html: DOMPurify.sanitize(milestonePage?.data?.description),
        }}
        className="text-[#666666] lg:text-xl text-lg lg:w-[80%] w-[100%]"
      />
    </div>
  );
};
export default MilestonesPage;
