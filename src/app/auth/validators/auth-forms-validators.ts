import { AbstractControl, ValidationErrors } from '@angular/forms';

export function validateDOB(DOB: AbstractControl): ValidationErrors | null {
    const dateNumber = Date.parse(DOB.value);

    if (isNaN(dateNumber)) {
        // first one is name of the error, and sec obj. is the value(of error message);
        return {invalidDate: {value: 'Date is not valid; valid date formate(yyyy/mm/dd)'}};
    }

    const date = new Date(dateNumber);

    if (date > new Date()) {
        return {futureDate: {value: 'DOB could not be a future date.'}};
    }

    if ((new Date().getFullYear() - date.getFullYear()) > 120) {
        return {ageLimitExceed: {value: 'Your age is exceed than 120 years which is not possible.'}};
    }

    return null;
}

export function validatePhoneNumber(phone: AbstractControl): ValidationErrors | null {
    const no = phone.value as string;
    let er = '';

    if (isNaN(Number(no))) {
        er = 'phone number must contain only digits';
        return {invalid: {value: er}};
    }

    if (no.length !== 11) {
        er = 'a valid phone number contain only 11 digits';
        return {invalid: {value: er}};
    }

    if (!(no.startsWith('03'))) {
        er = 'phone number must start with 03';
        return {invalid: {value: er}};
    }

    return null;
}

export function invalidNumber(num: AbstractControl): ValidationErrors | null {
    const no = num.value as string;

    if (isNaN(Number(no)) || Number(no) < 0) {
        return {invalidNumber: {value: 'this must be a non-fraction number and greater than or equal to zero.'}};
    }

    return null;
}
