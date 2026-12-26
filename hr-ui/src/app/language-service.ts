import { Injectable, computed, signal } from '@angular/core';

const ar = {
  title: 'نظام HR',
  menu: 'القائمة',
  employees: 'الموظفين',
  departments: 'الأقسام',

  addEmployee: 'إضافة موظف',
  editEmployee: 'تعديل موظف',
  addDepartment: 'إضافة قسم',
  editDepartment: 'تعديل قسم',

  fullName: 'الاسم الكامل',
  email: 'الإيميل',
  salary: 'الراتب',
  hireDate: 'تاريخ التعيين',
  department: 'القسم',
  chooseDepartment: 'اختر القسم',
  departmentName: 'اسم القسم',

  add: 'إضافة',
  edit: 'تعديل',
  save: 'حفظ التعديل',
  cancel: 'إلغاء',
  delete: 'حذف',

  noEmployees: 'ما في موظفين لسا',
  noDepartments: 'ما في أقسام لسا',
  confirmDelete: 'متأكد بدك تحذف الموظف؟',
  confirmDeleteDepartment: 'متأكد بدك تحذف القسم؟',

  success: 'نجاح',
  added: 'تمت الإضافة بنجاح',
  updated: 'تم حفظ التعديل بنجاح',
  deleted: 'تم الحذف بنجاح',

  error: 'خطأ',
  required: 'عبّي الاسم وتاريخ التعيين والقسم',
  requiredName: 'اكتب اسم القسم',
  saveFailed: 'ما انحفظ، تأكد من البيانات',
  deleteFailed: 'ما انحذف، جرب مرة ثانية',
  departmentNotEmpty: 'القسم فيه موظفين، ما بنقدر نحذفه',
  serverDown: 'ما قدرنا نوصل للسيرفر. تأكد إنه شغال وجرب مرة ثانية'
};

// typeof ar: لازم الإنجليزي يكون فيه نفس الكلمات بالضبط
const en: typeof ar = {
  title: 'HR System',
  menu: 'Menu',
  employees: 'Employees',
  departments: 'Departments',

  addEmployee: 'Add employee',
  editEmployee: 'Edit employee',
  addDepartment: 'Add department',
  editDepartment: 'Edit department',

  fullName: 'Full name',
  email: 'Email',
  salary: 'Salary',
  hireDate: 'Hire date',
  department: 'Department',
  chooseDepartment: 'Choose a department',
  departmentName: 'Department name',

  add: 'Add',
  edit: 'Edit',
  save: 'Save changes',
  cancel: 'Cancel',
  delete: 'Delete',

  noEmployees: 'No employees yet',
  noDepartments: 'No departments yet',
  confirmDelete: 'Delete this employee?',
  confirmDeleteDepartment: 'Delete this department?',

  success: 'Success',
  added: 'Added successfully',
  updated: 'Changes saved successfully',
  deleted: 'Deleted successfully',

  error: 'Error',
  required: 'Enter the name, hire date and department',
  requiredName: 'Enter the department name',
  saveFailed: 'Could not save. Check the data.',
  deleteFailed: 'Could not delete. Try again.',
  departmentNotEmpty: 'This department has employees, so it cannot be deleted.',
  serverDown: 'Could not reach the server. Check that it is running and try again.'
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  lang = signal(localStorage.getItem('lang') === 'en' ? 'en' : 'ar');
  t = computed(() => this.lang() === 'ar' ? ar : en);

  toggle() {
    this.lang.set(this.lang() === 'ar' ? 'en' : 'ar');
    localStorage.setItem('lang', this.lang());
  }
}