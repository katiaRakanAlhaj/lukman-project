import { useQuery } from "@tanstack/react-query";
import {fetchMilestoneSearch, fetchMilestone, fetchMilestoneCategory, fetchMilestoneTopics, fetchMilestonePage } from "../api/fetchMilestone";

export const useFetchMilestoneCategory = () => {
  return useQuery({
    queryKey: ["milestone-category"],
    queryFn: fetchMilestoneCategory,
  });
};
export const useFetchMilestonePage= () => {
  return useQuery({
    queryKey: ["milestone-page"],
    queryFn: fetchMilestonePage,
  });
};


export const useFetchMilestones = (categoryId = null, sort = "", topicId = null, enabled = true) => {
  return useQuery({
    queryKey: ["milestones", categoryId, sort, topicId],
    queryFn: () => fetchMilestone(categoryId, sort, topicId),
    enabled,
  });
};

export const useFetchMilestoneSearch = (search = "") => {
  return useQuery({
    queryKey: ["milestones-search", search],
    queryFn: () => fetchMilestoneSearch(search),
    enabled: !!search && search.trim() !== "",
  });
};

export const useFetchMilestoneTopics = (categoryId) => {
  return useQuery({
    queryKey: ["milestone-topics", categoryId ?? "all"],
    queryFn: () => fetchMilestoneTopics(categoryId),
    enabled: categoryId !== undefined,   // null = all, undefined = skip
  });
};