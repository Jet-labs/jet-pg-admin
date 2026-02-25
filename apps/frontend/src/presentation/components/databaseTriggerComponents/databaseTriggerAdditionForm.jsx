import { Spinner } from "../ui/spinner";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useFormik } from "formik";
import React from "react";
import { CONSTANTS } from "../../../constants";
import { getAllDatabaseTablesAPI } from "../../../data/apis/databaseTable";
import { createDatabaseTriggerAPI } from "../../../data/apis/databaseTrigger";
import { formValidations } from "../../../utils/formValidation";
import { displayError, displaySuccess } from "../../../utils/notification";
import PropTypes from "prop-types";
import { ReactQueryLoadingErrorWrapper } from "../ui/reactQueryLoadingErrorWrapper";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import Select from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { Textarea } from "../ui/textarea";

export const DatabaseTriggerAdditionForm = ({
  tenantID,
  databaseSchemaName,
}) => {
  DatabaseTriggerAdditionForm.propTypes = {
    tenantID: PropTypes.number.isRequired,
    databaseSchemaName: PropTypes.string.isRequired,
  };
  const queryClient = useQueryClient();
  const {
    isLoading: isLoadingDatabaseTables,
    data: databaseTables,
    error: loadDatabaseTablesError,
    isFetching: isFetchingDatabaseTables,
    isRefetching: isRefetechingDatabaseTables,
    refetch: refetchDatabaseTables,
  } = useQuery({
    queryKey: [
      CONSTANTS.REACT_QUERY_KEYS.DATABASE_TABLES(tenantID, databaseSchemaName),
    ],
    queryFn: () => getAllDatabaseTablesAPI({ tenantID, databaseSchemaName }),
    refetchOnWindowFocus: false,
  });
  const { isPending: isAddingDatabaseTrigger, mutate: addTrigger } =
    useMutation({
      mutationFn: (data) => {
        return createDatabaseTriggerAPI({
          tenantID,
          databaseSchemaName,
          databaseTriggerData: data,
        });
      },
      retry: false,
      onSuccess: () => {
        displaySuccess(CONSTANTS.STRINGS.ADD_TRIGGER_FORM_TRIGGER_CREATED);
        queryClient.invalidateQueries([
          CONSTANTS.REACT_QUERY_KEYS.DATABASE_TRIGGERS(
            tenantID,
            databaseSchemaName
          ),
        ]);
      },
      onError: (error) => {
        displayError(error);
      },
    });
  const triggerAdditionForm = useFormik({
    initialValues: {
      databaseSchemaName: "public",
      databaseTableName: "",
      databaseTriggerName: "",
      triggerTiming: "AFTER",
      triggerEvents: ["INSERT"],
      triggerFunctionName: "",
      forEach: "ROW",
      whenCondition: "",
      referencingOld: "",
      referencingNew: "",
      deferrable: false,
      initiallyDeferred: false,
    },
    validationSchema: formValidations.triggerAdditionFormValidationSchema,
    onSubmit: async (data) => {
      addTrigger(data);
    },
  });

  const _toggleEvent = (event) => {
    const currentEvents = triggerAdditionForm.values.triggerEvents;
    const newEvents = currentEvents.includes(event)
      ? currentEvents.filter((e) => e !== event)
      : [...currentEvents, event];
    triggerAdditionForm.setFieldValue("triggerEvents", newEvents);
  };

  return (
    <section className="max-w-3xl w-full">
      <h1 className="text-xl font-bold leading-tight tracking-tight text-foreground md:text-2xl  p-3">
        {CONSTANTS.STRINGS.ADD_TRIGGER_FORM_TITLE}
      </h1>

      <ReactQueryLoadingErrorWrapper
        isLoading={isLoadingDatabaseTables}
        isFetching={isFetchingDatabaseTables}
        isRefetching={isRefetechingDatabaseTables}
        refetch={refetchDatabaseTables}
        error={loadDatabaseTablesError}
      >
        {" "}
        <form
          className="space-y-3 md:space-y-4 mt-5 p-3"
          onSubmit={triggerAdditionForm.handleSubmit}
        >
          {/* Basic Information */}
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-xs text-muted-foreground mb-1">
                {CONSTANTS.STRINGS.ADD_TRIGGER_FORM_TRIGGER_NAME_LABEL}
              </label>
              <Input
                name="databaseTriggerName"
                placeholder={
                  CONSTANTS.STRINGS.ADD_TRIGGER_FORM_TRIGGER_NAME_PLACEHOLDER
                }
                onBlur={triggerAdditionForm.handleBlur}
                value={triggerAdditionForm.values.databaseTriggerName}
                onChange={triggerAdditionForm.handleChange}
              />
              {triggerAdditionForm.touched.databaseTriggerName &&
                triggerAdditionForm.errors.databaseTriggerName && (
                <div className="text-destructive text-xs">
                    {triggerAdditionForm.errors.databaseTriggerName}
                  </div>
                )}
            </div>
          </div>

          {/* Trigger Configuration */}
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-1">
              <label className="block text-xs text-muted-foreground mb-1">
                {CONSTANTS.STRINGS.ADD_TRIGGER_FORM_TABLE_NAME_LABEL}
              </label>
              {databaseTables && (
                <Select
                  value={triggerAdditionForm.values.databaseTableName}
                  onChange={(value) =>
                    triggerAdditionForm.setFieldValue("databaseTableName", value)
                  }
                  onBlur={() =>
                    triggerAdditionForm.setFieldTouched("databaseTableName", true)
                  }
                  options={databaseTables.map((table) => ({
                    label: table.databaseTableName,
                    value: table.databaseTableName,
                  }))}
                />
              )}

              {triggerAdditionForm.touched.databaseTableName &&
                triggerAdditionForm.errors.databaseTableName && (
                <div className="text-destructive text-xs">
                    {triggerAdditionForm.errors.databaseTableName}
                  </div>
                )}
            </div>
            <div className="col-span-1">
              <label className="block text-xs text-muted-foreground mb-1">
                {CONSTANTS.STRINGS.ADD_TRIGGER_FORM_TIMING_LABEL}
              </label>
              <Select
                value={triggerAdditionForm.values.triggerTiming}
                onChange={(value) =>
                  triggerAdditionForm.setFieldValue("triggerTiming", value)
                }
                onBlur={() =>
                  triggerAdditionForm.setFieldTouched("triggerTiming", true)
                }
                options={CONSTANTS.PG_TRIGGER_FORM_TIMING_OPTIONS.map((timing) => ({
                  label: timing,
                  value: timing,
                }))}
              />
            </div>
            <div className="col-span-1">
              <label className="block text-xs text-muted-foreground mb-1">
                {CONSTANTS.STRINGS.ADD_TRIGGER_FORM_FOR_EACH_LABEL}
              </label>
              <Select
                value={triggerAdditionForm.values.forEach}
                onChange={(value) =>
                  triggerAdditionForm.setFieldValue("forEach", value)
                }
                onBlur={() =>
                  triggerAdditionForm.setFieldTouched("forEach", true)
                }
                options={CONSTANTS.PG_TRIGGER_FORM_FOR_EACH_OPTIONS.map((option) => ({
                  label: option,
                  value: option,
                }))}
              />
            </div>

            <div className="col-span-3">
              <label className="block text-xs text-muted-foreground mb-1">
                {CONSTANTS.STRINGS.ADD_TRIGGER_FORM_EVENTS_LABEL}
              </label>
              <div className="flex w-full flex-row justify-between items-center">
                {CONSTANTS.PG_TRIGGER_FORM_EVENT_OPTIONS.map((event) => (
                  <label
                    key={event}
                    className="flex items-center text-sm font-medium text-foreground gap-1"
                  >
                    <Checkbox
                      checked={triggerAdditionForm.values.triggerEvents.includes(
                        event
                      )}
                      onChange={() => _toggleEvent(event)}
                    >
                      {event}
                    </Checkbox>
                  </label>
                ))}
              </div>
              {triggerAdditionForm.errors.triggerEvents && (
                <div className="text-destructive text-xs">
                  {triggerAdditionForm.errors.triggerEvents}
                </div>
              )}
            </div>
          </div>

          {/* Function Reference */}
          <div>
            <label className="block text-xs text-muted-foreground mb-1">
              {CONSTANTS.STRINGS.ADD_TRIGGER_FORM_FUNCTION_NAME_LABEL}
            </label>
            <Input
              name="triggerFunctionName"
              onBlur={triggerAdditionForm.handleBlur}
              value={triggerAdditionForm.values.triggerFunctionName}
              onChange={triggerAdditionForm.handleChange}
            />
            {triggerAdditionForm.touched.triggerFunctionName &&
              triggerAdditionForm.errors.triggerFunctionName && (
              <div className="text-destructive text-xs">
                  {triggerAdditionForm.errors.triggerFunctionName}
                </div>
              )}
          </div>

          {/* Conditional Section */}
          <div className="space-y-4 border-t pt-4">
            <div>
              <label className="block text-xs text-muted-foreground mb-1">
                {CONSTANTS.STRINGS.ADD_TRIGGER_FORM_WHEN_CONDITION_LABEL}
              </label>
              <Textarea
                name="whenCondition"
                onBlur={triggerAdditionForm.handleBlur}
                value={triggerAdditionForm.values.whenCondition}
                onChange={triggerAdditionForm.handleChange}
                placeholder="e.g., NEW.column_name > 100"
              />
            </div>

            {triggerAdditionForm.values.triggerTiming === "INSTEAD OF" && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-muted-foreground mb-1">
                    {CONSTANTS.STRINGS.ADD_TRIGGER_FORM_REF_OLD_LABEL}
                  </label>
                  <Input
                    name="referencingOld"
                    onBlur={triggerAdditionForm.handleBlur}
                    value={triggerAdditionForm.values.referencingOld}
                    onChange={triggerAdditionForm.handleChange}
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-1">
                    {CONSTANTS.STRINGS.ADD_TRIGGER_FORM_REF_NEW_LABEL}
                  </label>
                  <Input
                    name="referencingNew"
                    onBlur={triggerAdditionForm.handleBlur}
                    value={triggerAdditionForm.values.referencingNew}
                    onChange={triggerAdditionForm.handleChange}
                  />
                </div>
              </div>
            )}

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  name="deferrable"
                  checked={triggerAdditionForm.values.deferrable}
                  onChange={triggerAdditionForm.handleChange}
                >
                  <span className="text-sm font-medium text-foreground">
                    {CONSTANTS.STRINGS.ADD_TRIGGER_FORM_DEFERRABLE_LABEL}
                  </span>
                </Checkbox>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  name="initiallyDeferred"
                  checked={triggerAdditionForm.values.initiallyDeferred}
                  onChange={triggerAdditionForm.handleChange}
                  disabled={!triggerAdditionForm.values.deferrable}
                >
                  <span className="text-sm font-medium text-foreground">
                    {CONSTANTS.STRINGS.ADD_TRIGGER_FORM_INITIALLY_DEFERRED_LABEL}
                  </span>
                </Checkbox>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <Button
              htmlType="submit"
              loading={isAddingDatabaseTrigger}
              disabled={isAddingDatabaseTrigger}
            >
              {CONSTANTS.STRINGS.ADD_TRIGGER_FORM_SUBMIT}
            </Button>
          </div>
        </form>
      </ReactQueryLoadingErrorWrapper>
    </section>
  );
};
