import React, { useEffect, useMemo, useState } from 'react';
import Action from './Components/FormAction';
import FormFilterBar from './Components/FormFilterBar';
import FormBody from './Components/FormBody';
import { useForm, useWatch } from 'react-hook-form';
import {
  taxDeclarationDefaultValues,
  taxDeclarationScheme,
  type TaxDeclarationPayload,
} from 'src/validate/taxDeclarationScheme';
import { yupResolver } from '@hookform/resolvers/yup';
import useSticky from 'src/hooks/useSticky';
import TableTNCN from './Components/TableTNCN';
import TableTTDB from './Components/TableTTDB';
import TableTNMT from './Components/TableTNMT';
import useTaxDeclaration from 'src/store/useTaxDeclaration';
import { Modal, notification, Spin } from 'antd';
import type {
  Business,
  EnvironmentTaxProductPayload,
  PeriodFilterValue,
  SpecialTaxProductPayload,
} from 'src/types/tax.type';
import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import TaxAgent from './Components/TaxAgent';
import TaxRegistrationModal from './Components/TaxRegistrationModal';
import BusinessAddressModal from './Components/BusinessAddressModal';
import BusinessModal from './Components/BusinessModal';
import TaxRegistrationNoIdModal from './Components/TaxRegistrationNoIdModal';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import utc from 'dayjs/plugin/utc';
// import { createXML } from './Components/exportXml';
// import { exportXML } from 'src/utils/utils';

dayjs.extend(utc);
dayjs.extend(isSameOrAfter);

const TaxDeclarationDetail: React.FC = () => {
  const {
    control,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<TaxDeclarationPayload>({
    resolver: yupResolver(taxDeclarationScheme),
    defaultValues: taxDeclarationDefaultValues,
    mode: 'onBlur',
  });
  const domainStorage = localStorage.getItem('domain');
  const { id } = useParams();
  const location = useLocation();
  const { state } = location;
  const [editMode, setEditMode] = useState(!id);
  const [previewModal, setPreviewModal] = useState(false);
  const [taxPeriodType, setTaxPeriodType] = useState<string | undefined>(
    undefined
  );
  const navigate = useNavigate();
  const { sentinelRef, isSticky } = useSticky();
  const [taxRegistrationModalVisible, setTaxRegistrationModalVisible] =
    useState(false);
  const [taxRegistrationNoIdModalVisible, setTaxRegistrationNoIdModalVisible] =
    useState(false);
  const [businessAddressModalVisible, setBusinessAddressModalVisible] =
    useState(false);
  const [businessSelection, setBusinessSelection] = useState<{
    selectedRowKeys: React.Key[];
    selectedRow: Business[];
  } | null>({ selectedRowKeys: [], selectedRow: [] });
  const [businessModalVisible, setBusinessModalVisible] = useState(false);
  const [specialTaxProductsPayload, setSpecialTaxProductsPayload] = useState<
    SpecialTaxProductPayload[]
  >([]);
  const [environmentPayload, setEnvironmentPayload] = useState<
    EnvironmentTaxProductPayload[]
  >([]);
  const isFirstTime = useWatch({ control, name: 'isFirstTime' });
  const {
    fetchSpecialTaxProducts,
    fetchEnvironmentTaxProducts,
    getSectorTotal,
    createTaxDeclaration,
    getTaxDeclarationDetail,
    updateTaxDeclaration,
    specialTaxProducts,
    environmentTaxProducts,
    specialTaxProductsLoading,
    environmentTaxProductsLoading,
    sectorTotalLoading,
    sectorTotal,
    detailTax,
    detailLoading,
  } = useTaxDeclaration();
  const [filterBarSelected, setFilterBarSelected] =
    useState<PeriodFilterValue | null>(null);

  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      notification.warning({ message: 'Vui lòng điền các thông tin yêu cầu' });
    }
  }, [errors]);

  const formatDate = (value: string | null): string | null => {
    return value ? dayjs(value).utc().toISOString() : null;
  };

  const onSubmit = async (data: TaxDeclarationPayload) => {
    const payload = {
      ...data,
      fromDate: filterBarSelected?.fromDate || '',
      toDate: filterBarSelected?.toDate || '',
      name: `Tờ khai thuế đối với hộ kinh doanh, cá nhân kinh doanh (01/CNKD) ${filterBarSelected?.text}`,
      specialTaxDeclarations: specialTaxProductsPayload,
      environmentTaxDeclarations: environmentPayload,
      taxPeriod: filterBarSelected?.text || '',
      businessIds: businessSelection?.selectedRowKeys,
      distributionRevenue: sectorTotal.distribute,
      constructionRevenue: sectorTotal.construction,
      produceRevenue: sectorTotal.produce,
      otherRevenue: sectorTotal.others,
      taxAgentContractDate: formatDate(data.taxAgentContractDate),
      dateOfBirth: formatDate(data?.dateOfBirth),
      signDate: formatDate(data?.signDate),
      idIssuedDate: formatDate(data?.idIssuedDate),
      passportIssuedDate: formatDate(data?.passportIssuedDate),
      travelDocumentIssuedDate: formatDate(data?.travelDocumentIssuedDate),
      borderIdIssuedDate: formatDate(data?.borderIdIssuedDate),
      otherIdIssuedDate: formatDate(data?.otherIdIssuedDate),
      businessRegistrationDate: formatDate(data?.businessRegistrationDate),
      domain: domainStorage || '',
    };
    if (editMode && id) {
      await updateTaxDeclaration(id, payload);
      setEditMode(false);
      await getTaxDeclarationDetail(id);
    } else {
      await createTaxDeclaration(payload);
      setFilterBarSelected(null);
      navigate(-1);
    }
  };

  const isBusinessChanged = useWatch({
    control,
    name: 'isBusinessChanged',
  });
  const isChangedBusinessAddress = useWatch({
    control,
    name: 'hasChangedBusinessAddress',
  });

  useEffect(() => {
    if (detailTax && !editMode) {
      return;
    }

    if (isBusinessChanged) {
      const businessString = businessSelection?.selectedRow
        .map((item) => item.businessName)
        .join('; ');
      setValue('businessSector', businessString || '');
    } else {
      setValue('businessSector', '');
      setBusinessSelection(null);
    }
  }, [isBusinessChanged, businessSelection]);

  useEffect(() => {
    if (detailTax && !editMode) {
      return;
    }
    setValue('numberOfTaxDeclaration', isFirstTime ? 0 : 1);
  }, [isFirstTime]);

  const fetchData = (startDate: string, endDate: string) => {
    if (domainStorage) {
      getSectorTotal(startDate, endDate, domainStorage);
      fetchSpecialTaxProducts();
      fetchEnvironmentTaxProducts();
    }
  };

  const handleLoad = async () => {
    const isValidRange = dayjs(filterBarSelected?.toDate).isSameOrAfter(
      dayjs(filterBarSelected?.fromDate)
    );
    const isSameMonthAndYear = dayjs(filterBarSelected?.fromDate).isSame(
      filterBarSelected?.toDate,
      'month'
    );
    if (!filterBarSelected?.text) {
      notification.warning({
        message: 'Vui lòng chọn kỳ kê khai thuế',
      });
      return;
    }
    if (!isValidRange) {
      notification.warning({
        message: 'Vui lòng chọn khoảng thời gian đúng',
      });
      return;
    }
    if (taxPeriodType === 'QUARTERLY' && isSameMonthAndYear) {
      notification.warning({
        message: 'Vui lòng không chọn cùng tháng trong 1 quý',
      });
      return;
    }
    const startDate = filterBarSelected?.fromDate
      ? dayjs(filterBarSelected?.fromDate).format('YYYY-MM-DD')
      : '';
    const endDate = filterBarSelected?.toDate
      ? dayjs(filterBarSelected?.toDate).format('YYYY-MM-DD')
      : '';
    fetchData(startDate, endDate);
  };

  useEffect(() => {
    if (editMode && id) {
      fetchSpecialTaxProducts();
      fetchEnvironmentTaxProducts();
    }
  }, [editMode, id]);

  useEffect(() => {
    if (id) {
      getTaxDeclarationDetail(id);
    }
  }, [id]);

  useEffect(() => {
    if (detailTax) {
      setValue('isSelfDeclaredTaxpayer', detailTax.isSelfDeclaredTaxpayer);
      setValue('isLumpSumTaxpayer', detailTax.isLumpSumTaxpayer);
      setValue('isOccasionalTaxpayer', detailTax.isOccasionalTaxpayer);
      setValue(
        'isTaxDeclaredByRepresentative',
        detailTax.isTaxDeclaredByRepresentative
      );
      setValue(
        'isRevenueConfirmedByAuthority',
        detailTax.isRevenueConfirmedByAuthority
      );
      setValue('isConvertedTaxpayer', detailTax.isConvertedTaxpayer);
      setValue('name', detailTax.name);
      setValue('taxPeriod', detailTax.taxPeriod);
      setValue('isFirstTime', detailTax.isFirstTime);
      setValue('numberOfTaxDeclaration', detailTax.numberOfTaxDeclaration);
      setValue('taxpayer', detailTax.taxpayer);
      setValue('storeName', detailTax.storeName);
      setValue('bankAccount', detailTax.bankAccount);
      setValue('taxCode', detailTax.taxCode);
      setValue('businessSector', detailTax.businessSector);
      setValue('isBusinessChanged', detailTax.isBusinessChanged);
      setValue('businessArea', detailTax.businessArea);
      setValue('isRented', detailTax.isRented);
      setValue('numberOfRegularEmployees', detailTax.numberOfRegularEmployees);
      setValue(
        'dailyOperatingTimeFrom',
        detailTax.dailyOperatingTimeFrom
          ? dayjs(detailTax.dailyOperatingTimeFrom, 'HH:mm:ss').format('HH:mm')
          : null
      );
      setValue(
        'dailyOperatingTimeTo',
        detailTax.dailyOperatingTimeTo
          ? dayjs(detailTax.dailyOperatingTimeTo, 'HH:mm:ss').format('HH:mm')
          : null
      );
      setValue(
        'isOperatingAtBorderMarket',
        detailTax.isOperatingAtBorderMarket
      );
      setValue(
        'hasChangedBusinessAddress',
        detailTax.hasChangedBusinessAddress
      );
      setValue('residentialAddress', detailTax.residentialAddress);
      setValue('storeStreet', detailTax.storeStreet);
      setValue('storeWard', detailTax.storeWard);
      setValue('storeDistrict', detailTax.storeDistrict);
      setValue('storeProvince', detailTax.storeProvince);
      setValue('phoneNumber', detailTax.phoneNumber);
      setValue('faxNumber', detailTax.faxNumber);
      setValue('email', detailTax.email);
      setValue('taxAuthorizationDocument', detailTax.taxAuthorizationDocument);
      setValue(
        'isIndividualNotRegisteredForTax',
        detailTax.isIndividualNotRegisteredForTax
      );
      setValue(
        'isIndividualWithoutIdInVietnam',
        detailTax.isIndividualWithoutIdInVietnam
      );
      setValue('taxAgentName', detailTax.taxAgentName);
      setValue('taxCodeIfNotAvailable', detailTax.taxCodeIfNotAvailable);
      setValue('taxAgentContractNumber', detailTax.taxAgentContractNumber);
      setValue(
        'taxAgentContractDate',
        detailTax.taxAgentContractDate
          ? dayjs(detailTax.taxAgentContractDate).toISOString()
          : null
      );
      setValue(
        'nameOfRepresentativeOrganization',
        detailTax.nameOfRepresentativeOrganization
      );
      setValue(
        'taxCodeOfRepresentativeOrganization',
        detailTax.taxCodeOfRepresentativeOrganization
      );
      setValue(
        'addressOfRepresentativeOrganization',
        detailTax.addressOfRepresentativeOrganization
      );
      setValue(
        'phoneOfRepresentativeOrganization',
        detailTax.phoneOfRepresentativeOrganization
      );
      setValue(
        'faxOfRepresentativeOrganization',
        detailTax.faxOfRepresentativeOrganization
      );
      setValue(
        'emailOfRepresentativeOrganization',
        detailTax.emailOfRepresentativeOrganization
      );
      setValue('taxPersonName', detailTax.taxPersonName);
      setValue('taxPersonSign', detailTax.taxPersonSign);
      setValue('license', detailTax.license);
      setValue(
        'signDate',
        detailTax.signDate ? dayjs(detailTax.signDate).toISOString() : null
      );

      if (detailTax.isIndividualNotRegisteredForTax) {
        setValue('dateOfBirth', dayjs(detailTax.dateOfBirth).toISOString());
        setValue('nationality', detailTax.nationality || '');
        setValue('idNumber', detailTax.idNumber || '');
        setValue('idIssuedDate', dayjs(detailTax.idIssuedDate).toISOString());
        setValue('idIssuedBy', detailTax.idIssuedBy || '');
      }

      if (detailTax.isIndividualWithoutIdInVietnam) {
        setValue('passportNumber', detailTax.passportNumber || '');
        setValue(
          'passportIssuedDate',
          dayjs(detailTax.passportIssuedDate).toISOString()
        );
        setValue('passportIssuedBy', detailTax.passportIssuedBy || '');
        setValue('travelDocumentNumber', detailTax.travelDocumentNumber);
        setValue(
          'travelDocumentIssuedDate',
          detailTax.travelDocumentIssuedDate
            ? dayjs(detailTax.travelDocumentIssuedDate).toISOString()
            : null
        );
        setValue('travelDocumentIssuedBy', detailTax.travelDocumentIssuedBy);
        setValue('borderIdNumber', detailTax.borderIdNumber);
        setValue(
          'borderIdIssuedDate',
          detailTax.borderIdIssuedDate
            ? dayjs(detailTax.borderIdIssuedDate).toISOString()
            : null
        );
        setValue('borderIdIssuedBy', detailTax.borderIdIssuedBy);
        setValue('otherIdNumber', detailTax.otherIdNumber);
        setValue(
          'otherIdIssuedDate',
          detailTax.otherIdIssuedDate
            ? dayjs(detailTax.otherIdIssuedDate).toISOString()
            : null
        );
        setValue('otherIdIssuedBy', detailTax.otherIdIssuedBy);
        setValue('permanentStreet', detailTax.permanentStreet || '');
        setValue('permanentWard', detailTax.permanentWard || '');
        setValue('permanentCity', detailTax.permanentCity || '');
        setValue('permanentProvince', detailTax.permanentProvince || '');
        setValue('currentStreet', detailTax.currentStreet || '');
        setValue('currentWard', detailTax.currentWard || '');
        setValue('currentDistrict', detailTax.currentDistrict || '');
        setValue('currentProvince', detailTax.currentProvince || '');
        setValue(
          'businessRegistrationNumber',
          detailTax.businessRegistrationNumber
        );
        setValue(
          'businessRegistrationDate',
          detailTax.businessRegistrationDate
            ? dayjs(detailTax.businessRegistrationDate).toISOString()
            : null
        );
        setValue(
          'businessRegistrationAgency',
          detailTax.businessRegistrationAgency
        );
        setValue('businessCapital', Number(detailTax.businessCapital) || 0);
      }

      if (detailTax?.business?.length) {
        const ids = detailTax.business?.map((item) => item.id);
        setBusinessSelection((prev) => ({
          ...prev!,
          selectedRowKeys: ids,
        }));
      }

      setValue(
        'businessAddress',
        `${detailTax.businessStreet}, ${detailTax.businessWard}, ${detailTax.businessDistrict}, ${detailTax.businessProvince}`
      );

      if (detailTax?.hasChangedBusinessAddress) {
        setValue('businessStreet', detailTax.businessStreet);
        setValue('businessWard', detailTax.businessWard);
        setValue('businessDistrict', detailTax.businessDistrict);
        setValue('businessProvince', detailTax.businessProvince);
      }

      if (detailTax?.environmentTaxDeclarations?.length) {
        const environmentTaxDeclarations =
          detailTax.environmentTaxDeclarations.map((item) => ({
            name: item.name,
            code: item.code,
            unit: item.unit,
            quantity: item.quantity,
            environment: item.environment,
            tax: item.tax,
            total: item.total,
            type: item.type,
          }));
        setEnvironmentPayload(environmentTaxDeclarations);
      }

      if (detailTax?.specialTaxDeclarations?.length) {
        const specialTaxDeclarations = detailTax.specialTaxDeclarations.map(
          (item) => ({
            name: item.name,
            code: item.code,
            unit: item.unit,
            revenue: item.revenue,
            tax: item.tax,
            total: item.total,
          })
        );
        setSpecialTaxProductsPayload(specialTaxDeclarations);
      }
    }
  }, [detailTax]);

  const handleExportPDF = async () => {
    localStorage.setItem('exportData', JSON.stringify(detailTax));
    window.open(`${import.meta.env.VITE_BASE_URL}/download`, '_blank');
  };

  // const handleExportXML = () => {
  //   if (!detailTax) {
  //     console.error('Chi tiết thuế trống, không tạo XML được');
  //     return;
  //   }
  //   const xmlFile = createXML(detailTax);
  //   return exportXML(xmlFile, 'KhaiBaoThue.xml');
  // };

  const handlePreview = (data: TaxDeclarationPayload) => {
    if (Object.keys(errors).length > 0) {
      notification.warning({ message: 'Vui lòng điền các thông tin yêu cầu' });
    }
    const dataPreview = {
      ...data,
      fromDate: filterBarSelected?.fromDate || '',
      toDate: filterBarSelected?.toDate || '',
      name: `Tờ khai thuế đối với hộ kinh doanh, cá nhân kinh doanh (01/CNKD) ${filterBarSelected?.text}`,
      specialTaxDeclarations: specialTaxProductsPayload,
      environmentTaxDeclarations: environmentPayload,
      taxPeriod: filterBarSelected?.text || '',
      businessIds: businessSelection?.selectedRowKeys,
      distributionRevenue: sectorTotal.distribute,
      constructionRevenue: sectorTotal.construction,
      produceRevenue: sectorTotal.produce,
      otherRevenue: sectorTotal.others,
      taxAgentContractDate: formatDate(data.taxAgentContractDate),
      dateOfBirth: formatDate(data?.dateOfBirth),
      signDate: formatDate(data?.signDate),
      idIssuedDate: formatDate(data?.idIssuedDate),
      passportIssuedDate: formatDate(data?.passportIssuedDate),
      travelDocumentIssuedDate: formatDate(data?.travelDocumentIssuedDate),
      borderIdIssuedDate: formatDate(data?.borderIdIssuedDate),
      otherIdIssuedDate: formatDate(data?.otherIdIssuedDate),
      businessRegistrationDate: formatDate(data?.businessRegistrationDate),
      backAccount: '',
    };
    localStorage.setItem('previewData', JSON.stringify(dataPreview));
    setPreviewModal(true);
  };

  const handleTaxRegistration = async () => {
    const isValid = await trigger([
      'dateOfBirth',
      'nationality',
      'idNumber',
      'idIssuedDate',
      'idIssuedBy',
    ]);
    if (!isValid) {
      notification.warning({
        message: 'Vui lòng nhập các thông tin yêu cầu',
      });
      return;
    }
    setTaxRegistrationModalVisible(false);
  };

  const handleTaxRegistrationNoIdModal = async () => {
    const isValid = await trigger([
      'passportNumber',
      'passportIssuedDate',
      'passportIssuedBy',
      'permanentStreet',
      'permanentWard',
      'permanentCity',
      'permanentProvince',
      'currentStreet',
      'currentWard',
      'currentDistrict',
      'currentProvince',
    ]);
    if (!isValid) {
      notification.warning({
        message: 'Vui lòng nhập các thông tin yêu cầu',
      });
      return;
    }
    setTaxRegistrationNoIdModalVisible(false);
  };

  const loading = useMemo(() => {
    return (
      specialTaxProductsLoading &&
      environmentTaxProductsLoading &&
      sectorTotalLoading
    );
  }, [
    specialTaxProductsLoading,
    environmentTaxProductsLoading,
    sectorTotalLoading,
  ]);

  const hasBusinessError = [
    errors?.businessStreet?.message,
    errors?.businessWard?.message,
    errors?.businessDistrict?.message,
    errors?.businessProvince?.message,
  ].some(Boolean);
  return (
    <>
      <div ref={sentinelRef} />
      <div
        className={`sticky -top-4 z-10 px-4 py-2 -mx-4 -my-2 rounded-md transition-all duration-200 ${
          isSticky ? 'bg-white shadow-md' : ''
        }`}
      >
        <Action
          onSave={handleSubmit(onSubmit)}
          onEdit={() => setEditMode(true)}
          onLoad={handleLoad}
          onPreview={handleSubmit(handlePreview)}
          loading={detailLoading}
          editMode={editMode}
          title={state?.name}
          // onExportXML={handleExportXML}
          onExportPDF={handleExportPDF}
        />
      </div>
      {detailLoading && (
        <div className="flex items-center justify-center h-[60%]">
          <Spin />
        </div>
      )}
      {!detailLoading && (
        <>
          <div className="space-y-4 mt-6">
            <FormFilterBar
              valueSelected={(value, type) => {
                setTaxPeriodType(type);
                setFilterBarSelected(value);
                setValue('taxPeriod', value?.text);
              }}
              initData={{
                text: detailTax?.taxPeriod || '',
                fromDate: detailTax?.fromDate || '',
                toDate: detailTax?.toDate || '',
              }}
              editMode={editMode}
            />
            {loading ? (
              <div className="flex items-center justify-center h-[200px]">
                <Spin />
              </div>
            ) : detailTax ||
              (!!specialTaxProducts?.length &&
                !!environmentTaxProducts?.length) ? (
              <div className="space-y-4">
                <h3 className="bg-white p-4 rounded-md shadow-sm">
                  {editMode ? (
                    <>
                      Tờ khai thuế đối với hộ kinh doanh, cá nhân kinh doanh
                      (01/CNKD) {filterBarSelected?.text || ''}
                    </>
                  ) : (
                    detailTax?.name
                  )}
                </h3>
                <FormBody
                  control={control}
                  errors={errors}
                  taxPeriodText={filterBarSelected?.text || ''}
                  isIndividualNotRegisteredForTax={(checked) => {
                    if (checked) {
                      setTaxRegistrationModalVisible(true);
                    } else {
                      setValue('dateOfBirth', null);
                      setValue('nationality', '');
                      setValue('idNumber', '');
                      setValue('idIssuedDate', null);
                      setValue('idIssuedBy', '');
                    }
                  }}
                  isIndividualWithoutIdInVietnam={(checked) => {
                    if (checked) {
                      setTaxRegistrationNoIdModalVisible(true);
                    } else {
                      setValue('passportNumber', '');
                      setValue('passportIssuedDate', null);
                      setValue('passportIssuedBy', '');
                      setValue('permanentStreet', '');
                      setValue('permanentWard', '');
                      setValue('permanentCity', '');
                      setValue('permanentProvince', '');
                      setValue('currentStreet', '');
                      setValue('currentWard', '');
                      setValue('currentDistrict', '');
                      setValue('currentProvince', '');
                    }
                  }}
                  hasChangedBusinessAddress={() =>
                    setBusinessAddressModalVisible(true)
                  }
                  isBusinessChanged={() => setBusinessModalVisible(true)}
                  editMode={editMode}
                  setValue={setValue}
                  trigger={trigger}
                />
                <TableTNCN
                  sectorTotal={
                    editMode
                      ? sectorTotal
                      : {
                          distribute: detailTax?.distributionRevenue || 0,
                          produce: detailTax?.produceRevenue || 0,
                          others: detailTax?.otherRevenue || 0,
                          construction: detailTax?.constructionRevenue || 0,
                        }
                  }
                />
                <TableTTDB
                  specialTaxProducts={specialTaxProducts}
                  onDataCreate={(data) => {
                    setSpecialTaxProductsPayload(data);
                  }}
                  initData={detailTax?.specialTaxDeclarations || []}
                  editMode={editMode}
                />
                <TableTNMT
                  environmentTaxProducts={environmentTaxProducts}
                  onDataCreate={(data) => {
                    setEnvironmentPayload(data);
                  }}
                  editMode={editMode}
                  initData={detailTax?.environmentTaxDeclarations || []}
                />
                <TaxAgent
                  control={control}
                  errors={errors}
                  editMode={editMode}
                />
              </div>
            ) : (
              ''
            )}
          </div>
          <TaxRegistrationModal
            isOpen={taxRegistrationModalVisible}
            onClose={() => {
              setTaxRegistrationModalVisible(false);
            }}
            onConfirm={handleTaxRegistration}
            control={control}
            errors={errors}
          />
          <TaxRegistrationNoIdModal
            isOpen={taxRegistrationNoIdModalVisible}
            onClose={() => setTaxRegistrationNoIdModalVisible(false)}
            onConfirm={handleTaxRegistrationNoIdModal}
            control={control}
            errors={errors}
            setValue={setValue}
            trigger={trigger}
          />
          <BusinessAddressModal
            isOpen={businessAddressModalVisible}
            onClose={() => {
              setValue('hasChangedBusinessAddress', false);
              setBusinessAddressModalVisible(false);
            }}
            onConfirm={(value) => {
              if (isChangedBusinessAddress && hasBusinessError) {
                notification.warning({
                  message: 'Vui lòng nhập các thông tin yêu cầu',
                });
                return;
              }
              setValue('businessAddress', value);
              setBusinessAddressModalVisible(false);
            }}
            control={control}
            errors={errors}
          />
          <BusinessModal
            isOpen={businessModalVisible}
            onClose={() => setBusinessModalVisible(false)}
            onConfirm={(data) => {
              setBusinessModalVisible(false);
              setBusinessSelection(data);
            }}
          />
          <Modal
            open={previewModal}
            width={'60%'}
            onCancel={() => {
              setPreviewModal(false);
              localStorage.removeItem('previewData');
            }}
            destroyOnHidden
            footer={<></>}
          >
            <div className="w-full h-[80vh] p-4">
              <iframe
                src={`${window.location.origin}${import.meta.env.VITE_BASE_URL}/preview`}
                style={{ width: '100%', height: '100%' }}
                title="PDF Preview"
              />
            </div>
          </Modal>
        </>
      )}
    </>
  );
};

export default TaxDeclarationDetail;
