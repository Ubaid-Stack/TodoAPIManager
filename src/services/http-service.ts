import apiClient from "./api-client";

interface Entity {
  id: number;
}
const createHttpService = (endpoint: string) => {
  const getAll = <T>() => {
    const controller = new AbortController();

    const request = apiClient.get<T[]>(endpoint, {
      signal: controller.signal,
    });
    return {
      request,

      cancel: () => controller.abort(),
    };
  };

  const deleteItem = (id: number) => {
    return apiClient.delete(endpoint + "/" + id);
  };

  const create = <T>(entity: T) => {
    return apiClient.post(endpoint, entity);
  };

  const update = <T extends Entity>(entity: T) => {
    return apiClient.put(endpoint + "/" + entity.id, entity);
  };

  return { getAll, deleteItem, create, update };
};
export default createHttpService;
