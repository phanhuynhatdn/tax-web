import http from 'src/utils/http';
import { create } from 'zustand';
import type { Params } from 'src/types/params.type';
import type {
  Tax,
  SpecialTaxProduct,
  EnvironmentTaxProduct,
  SectorTotal,
  TaxDeclarationPayLoad,
  Business,
  TaxDeclarationDetails,
} from 'src/types/tax.type';
import { showError } from 'src/utils/error';
import { notification } from 'antd';

export interface FilterTax extends Params {}
export interface Filter extends Params {}
interface TaxDeclaration {
  taxesDeclaration: Tax[];
  specialTaxProducts: SpecialTaxProduct[];
  environmentTaxProducts: EnvironmentTaxProduct[];
  business: Business[];
  sectorTotal: SectorTotal;
  total: number;
  isLoading: boolean;
  specialTaxProductsLoading: boolean;
  environmentTaxProductsLoading: boolean;
  sectorTotalLoading: boolean;
  businessLoading: boolean;
  detailLoading: boolean;
  crawlLoading: boolean;
  detailTax: TaxDeclarationDetails | null;
  crawled: boolean;
  setCrawled: (state: boolean) => void;
  fetchTaxDeclaration: (params?: FilterTax) => Promise<void>;
  fetchBusiness: (params?: FilterTax) => Promise<void>;
  deleteTaxDeclaration: (ids: React.Key[]) => Promise<void>;
  fetchSpecialTaxProducts: () => Promise<void>;
  fetchEnvironmentTaxProducts: () => Promise<void>;
  getSectorTotal: (
    fromDate: string,
    toDate: string,
    domain: string
  ) => Promise<void>;
  createTaxDeclaration: (payload: TaxDeclarationPayLoad) => Promise<void>;
  getTaxDeclarationDetail: (id: string) => Promise<TaxDeclarationDetails>;
  updateTaxDeclaration: (
    id: string,
    payload: TaxDeclarationPayLoad
  ) => Promise<void>;
  resetData: () => void;
  crawlDataForReport: (domain: string) => Promise<void>;
}
const useTaxDeclaration = create<TaxDeclaration>((set) => ({
  taxesDeclaration: [],
  specialTaxProducts: [],
  environmentTaxProducts: [],
  business: [],
  sectorTotal: {
    distribute: 0,
    produce: 0,
    others: 0,
    construction: 0,
  },
  unit: [],
  total: 0,
  detailTax: null,
  isLoading: false,
  specialTaxProductsLoading: false,
  environmentTaxProductsLoading: false,
  sectorTotalLoading: false,
  businessLoading: false,
  detailLoading: false,
  crawlLoading: false,
  crawled: false,
  setCrawled: (state: boolean) => {
    set({ crawled: state });
  },
  resetData: () =>
    set({
      specialTaxProducts: [],
      environmentTaxProducts: [],
      business: [],
      sectorTotal: {
        distribute: 0,
        produce: 0,
        others: 0,
        construction: 0,
      },
    }),
  fetchTaxDeclaration: async (params?: FilterTax) => {
    set({ isLoading: true });
    try {
      const response = await http.get('/business-tax-declaration', {
        params,
      });
      set({
        taxesDeclaration: response.data.data,
        total: response.data.totalItems,
        detailTax: null,
      });
    } catch (error) {
      showError({
        error,
        title: 'Lấy thông tin danh sách khai báo thuế thất bại',
      });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },
  fetchBusiness: async (params?: FilterTax) => {
    set({ businessLoading: true });
    try {
      const response = await http.get('/business-tax-declaration/business', {
        params,
      });
      set({
        business: response.data.data,
        total: response.data.totalItems,
      });
    } catch (error) {
      showError({
        error,
        title: 'Lấy thông tin danh sách ngành nghề thất bại',
      });
      throw error;
    } finally {
      set({ businessLoading: false });
    }
  },
  deleteTaxDeclaration: async (ids: React.Key[]) => {
    set({ isLoading: true });
    try {
      await http.delete<React.Key[]>(`/business-tax-declaration`, {
        data: { ids },
      });
      notification.success({
        message: 'Xóa khai báo thuế thành công',
      });
    } catch (error) {
      showError({ error, title: 'Xóa khai báo thuế thất bại' });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },
  fetchSpecialTaxProducts: async () => {
    set({ specialTaxProductsLoading: true });
    try {
      const response = await http.get('/product/special');
      set({
        specialTaxProducts: response.data.data,
      });
    } catch (error) {
      showError({
        error,
        title: 'Lấy thông tin sản phẩm thuế tiêu thụ đặc biệt thất bại',
      });
      throw error;
    } finally {
      set({ specialTaxProductsLoading: false });
    }
  },
  fetchEnvironmentTaxProducts: async () => {
    set({ environmentTaxProductsLoading: true });
    try {
      const response = await http.get('/product/environment');
      set({
        environmentTaxProducts: response.data.data,
      });
    } catch (error) {
      showError({
        error,
        title: 'Lấy thông tin sản phẩm thuế môi trường thất bại',
      });
      throw error;
    } finally {
      set({ environmentTaxProductsLoading: false });
    }
  },
  getSectorTotal: async (fromDate: string, toDate: string, domain: string) => {
    set({ sectorTotalLoading: true });
    try {
      const response = await http.get('/product/order-line/sector-total', {
        params: {
          fromDate,
          toDate,
          domain,
        },
      });
      set({
        sectorTotal: response.data,
      });
    } catch (error) {
      throw error;
    } finally {
      set({ sectorTotalLoading: false });
    }
  },
  createTaxDeclaration: async (payload: TaxDeclarationPayLoad) => {
    set({ isLoading: true });
    try {
      const response = await http.post(`/business-tax-declaration`, payload);
      if (response?.data?.status && response?.data?.statusCode === 200) {
        notification.success({
          message: response?.data?.message,
        });
        set({ specialTaxProducts: [], environmentTaxProducts: [] });
      }
    } catch (error) {
      showError({
        error,
        title: 'Tạo thông tin khai báo thuế thất bại',
      });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },
  getTaxDeclarationDetail: async (
    id: string
  ): Promise<TaxDeclarationDetails> => {
    set({ detailLoading: true, detailTax: null });
    try {
      const response = await http.get<TaxDeclarationDetails>(
        `/business-tax-declaration/${id}`
      );
      set({ detailTax: response.data });
      return response.data;
    } catch (error) {
      showError({ error, title: 'Lấy chi tiết khai báo thuế thất bại' });
      throw error;
    } finally {
      set({ detailLoading: false });
    }
  },
  updateTaxDeclaration: async (id: string, payload: TaxDeclarationPayLoad) => {
    set({ isLoading: true });
    try {
      const response = await http.put(
        `/business-tax-declaration/${id}`,
        payload
      );
      if (response?.data?.status && response?.data?.statusCode === 200) {
        notification.success({
          message: response?.data?.message,
        });
      }
    } catch (error) {
      showError({
        error,
        title: 'Cập nhật thông tin khai báo thuế thất bại',
      });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },
  crawlDataForReport: async (domain: string) => {
    set({ crawlLoading: true });
    try {
      await http.get('/crawl/node', {
        params: {
          domain,
        },
      });
    } catch (error) {
      throw error;
    } finally {
      set({ crawlLoading: false });
    }
  },
}));
export default useTaxDeclaration;
