import client from "../../../../src/api/client";

/**
 * Fetch all milestone categories (for the sidebar).
 */
export const fetchMilestoneCategory = async () => {
  const response = await client.get(`/milestone/category`);
  return response.data;
};
export const fetchMilestonePage= async () => {
  const response = await client.get(`/milestones-page`);
  return response.data;
};

/**
 * Fetch milestones.
 * - category === "all"    → GET /milestones
 * - category === "العراق" → GET /milestones?category=العراق
 * - sort === "title_asc"  → GET /milestones?sort=title_asc
 * - both                 → GET /milestones?category=العراق&sort=title_asc
 */
export const fetchMilestone = async (categoryId, sort, topicId) => {
  const params = {};

  if (categoryId) {
    params.category_id = categoryId;
  }

  if (sort) {
    params.sort = sort;
  }

  if (topicId) {
    params.topic_id = topicId;
  }

  const response = await client.get(`/milestones`, { params });
  return response.data;
};
export const fetchMilestoneSearch = async (search) => {
  const response = await client.get(`/milestones-search`, {
    params: { q: search },
  });
  return response.data;
};
export const fetchMilestoneTopics = async (categoryId) => {
  const params = {};
  if (categoryId) {
    params.category_id = categoryId;
  }
  const response = await client.get(`/milestone/topics`, { params });
  return response.data;
};