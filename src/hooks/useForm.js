import { useState, useCallback } from "react";

/**
 * useForm – manage form values, validation and submission.
 *
 * @param {object}   initialValues  e.g. { email: "", password: "" }
 * @param {Function} validate       (values) => ({ field: "message" }). Empty object = valid.
 * @returns {{
 *   values, errors, touched, isSubmitting,
 *   handleChange, handleBlur, handleSubmit, reset, setFieldValue
 * }}
 *
 * handleSubmit(onSubmit) returns a submit handler; onSubmit(values) runs only when valid
 * and may be async. Works with text inputs and checkboxes.
 */
export default function useForm(initialValues, validate = () => ({})) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setFieldValue = useCallback(
    (name, value) => {
      setValues((prev) => {
        const next = { ...prev, [name]: value };
        setErrors(validate(next));
        return next;
      });
    },
    [validate]
  );

  const handleChange = useCallback(
    (e) => {
      const { name, type, value, checked } = e.target;
      setFieldValue(name, type === "checkbox" ? checked : value);
    },
    [setFieldValue]
  );

  const handleBlur = useCallback(
    (e) => {
      const { name } = e.target;
      setTouched((t) => ({ ...t, [name]: true }));
      setValues((v) => {
        setErrors(validate(v));
        return v;
      });
    },
    [validate]
  );

  const handleSubmit = useCallback(
    (onSubmit) => async (e) => {
      e?.preventDefault();
      const found = validate(values);
      setErrors(found);
      setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])));
      if (Object.keys(found).length) return;
      setIsSubmitting(true);
      try {
        await onSubmit(values);
      } finally {
        setIsSubmitting(false);
      }
    },
    [values, validate]
  );

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit, reset, setFieldValue };
}
