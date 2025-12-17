const { createApp, ref, watch }  = Vue;

createApp({
setup()  {
    
    const formData = ref({
      name: '', email: '',password: '',
      confirmPassword: ''
    });

        const errors = ref({
      name: '',email: '',password: '',confirmPassword: '' 
    });

  
    const isValidEmail = (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email) ;
    };

  
        const checkPasswordMatch = () => {
      if (formData.value.password && formData.value.confirmPassword) {
        if (formData.value.password !== formData.value.confirmPassword) {
          errors.value.confirmPassword = 'كلمة المرور غير متطابقة';
        } else {
          errors.value.confirmPassword = '';
        }
      }
    };

    watch(
      () => formData.value.password,
      () => {
        checkPasswordMatch() ;
      }
    );

   watch(
      () => formData.value.confirmPassword,
      () => {
        checkPasswordMatch();
      }
    );

    
    const handleSubmit = () => {
      console.log("form data is" , formData.value);
      errors.value = {
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
      };
      

      let hasError = false;
      if (!formData.value.name.trim()) {
        errors.value.name = 'يرجى إدخال الاسم الكامل';
        hasError = true;
      }
      if (!formData.value.email.trim()) {
        errors.value.email = 'يرجى إدخال بريد إلكتروني';
        hasError = true;
      } else if (!isValidEmail(formData.value.email)) {
        errors.value.email = 'يرجى إدخال بريد إلكتروني صحيح';
        hasError = true;
      }

      if (!formData.value.password) {
        errors.value.password = 'يرجى إدخال كلمة المرور';
        hasError = true;
      } else if (formData.value.password.length < 6) {
        errors.value.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
        hasError = true;
      }

      if (!formData.value.confirmPassword) {
        errors.value.confirmPassword = 'يرجى تأكيد كلمة المرور';
        hasError = true;
      }

      checkPasswordMatch();
      if (errors.value.confirmPassword) {
        hasError = true;
      }

      if (!hasError) {
        alert('تم التسجيل بنجاح!');
        console.log('بيانات النموذج:', formData.value);
        
        formData.value = {
          name: '',
          email: '',
          password: '',
          confirmPassword: ''
        };
      }
    };

    return {
      formData,
      errors,
      handleSubmit,
      checkPasswordMatch
    };
  }
}).mount('#app');