// Receipt Utilities - TypeScript file for receipt functionality

export class ReceiptGenerator {
    private form: HTMLFormElement | null = null;
    private previewElements: Record<string, HTMLElement | null> = {};

    constructor() {
        this.initialize();
    }

    private initialize(): void {
        this.form = document.getElementById('receiptForm') as HTMLFormElement;
        this.setupPreviewElements();
        this.setupEventListeners();
        this.setDefaultDate();
        this.updatePreview();
    }

    private setupPreviewElements(): void {
        this.previewElements = {
            previewNumber: document.getElementById('previewNumber'),
            previewAmount: document.getElementById('previewAmount'),
            previewCurrency: document.getElementById('previewCurrency'),
            previewCity: document.getElementById('previewCity'),
            previewDate: document.getElementById('previewDate'),
            previewPaidTo: document.getElementById('previewPaidTo'),
            previewConcept: document.getElementById('previewConcept'),
            previewAmountWords: document.getElementById('previewAmountWords'),
            previewCode: document.getElementById('previewCode'),
            previewApproved: document.getElementById('previewApproved'),
            previewSignature: document.getElementById('previewSignature'),
            previewIdNumber: document.getElementById('previewIdNumber')
        };
    }

    private setupEventListeners(): void {
        if (this.form) {
            this.form.addEventListener('input', () => this.updatePreview());
            this.form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }
    }

    private setDefaultDate(): void {
        const dateInput = document.getElementById('date') as HTMLInputElement;
        if (dateInput) {
            // Set to August 24, 2025 to match the image
            const targetDate = new Date('2025-08-24');
            dateInput.valueAsDate = targetDate;
        }
    }

    private padReceiptNumber(number: string): string {
        if (!number) return '003';
        const num = parseInt(number);
        if (isNaN(num)) return '003';
        return num.toString().padStart(3, '0');
    }

    private formatAmountWithDots(amount: string): string {
        if (!amount) return '0';
        const num = parseFloat(amount);
        if (isNaN(num)) return '0';
        return num.toLocaleString('es-CO');
    }

    private updatePreview(): void {
        if (!this.form) return;
        
        const formData = new FormData(this.form);
        
        // Update all preview fields
        const receiptNumber = this.padReceiptNumber(formData.get('receiptNumber') as string);
        this.updatePreviewField('previewNumber', receiptNumber, '003');
        
        // Handle amount with currency formatting
        const amount = formData.get('amount') as string;
        const currency = formData.get('currency') as string || 'COP';
        const formattedAmount = this.formatAmountWithDots(amount);
        const amountWithCurrency = `${formattedAmount} ${currency}`;
        this.updatePreviewField('previewAmount', amountWithCurrency, `70.000 ${currency}`);
        
        this.updatePreviewField('previewCurrency', currency, 'COP');
        this.updatePreviewField('previewCity', formData.get('city') as string, 'Urrao');
        this.updatePreviewField('previewPaidTo', formData.get('paidTo') as string, 'La Serrana Alojamiento Rural');
        this.updatePreviewField('previewConcept', formData.get('concept') as string, 'Alojamiento la noche del 21 de Agosto. Caja de compensación Comfenalco. nit: 8909008926');
        
        // Handle amount in words with currency
        const amountInWords = formData.get('amountInWords') as string;
        const amountWordsWithCurrency = amountInWords ? `${amountInWords} ${currency}` : `Setenta mil pesos ${currency}`;
        this.updatePreviewField('previewAmountWords', amountWordsWithCurrency, `Setenta mil pesos ${currency}`);
        
        this.updatePreviewField('previewSignature', formData.get('signature') as string, 'Ana M Correa Padierna');
        this.updatePreviewField('previewIdNumber', formData.get('idNumber') as string, '43342536');
        
        // Handle identification type selection
        this.updateIdentificationType(formData.get('idType') as string);
        
        // Handle date formatting
        this.updateDatePreview(formData.get('date') as string);
        
        // Handle Code and Approved fields visibility
        this.handleOptionalFieldsVisibility(formData);
    }

    private updatePreviewField(fieldId: string, value: string, defaultValue: string): void {
        const element = this.previewElements[fieldId];
        if (element) {
            element.textContent = value || defaultValue;
        }
    }

    private updateDatePreview(dateValue: string): void {
        const previewDate = this.previewElements.previewDate;
        if (previewDate) {
            if (dateValue) {
                const date = new Date(dateValue);
                const day = date.getDate().toString().padStart(2, '0');
                const month = (date.getMonth() + 1).toString().padStart(2, '0');
                const year = date.getFullYear().toString().slice(-2);
                previewDate.textContent = `${day}/${month}/${year}`;
            } else {
                previewDate.textContent = '24/08/25';
            }
        }
    }

    private updateIdentificationType(idType: string): void {
        const ccCheck = document.getElementById('ccCheck') as HTMLInputElement;
        const nitCheck = document.getElementById('nitCheck') as HTMLInputElement;
        
        if (ccCheck && nitCheck) {
            if (idType === 'CC') {
                ccCheck.checked = true;
                nitCheck.checked = false;
            } else if (idType === 'NIT') {
                ccCheck.checked = false;
                nitCheck.checked = true;
            } else {
                // Default to CC if no type is selected
                ccCheck.checked = true;
                nitCheck.checked = false;
            }
        }
    }

    private handleOptionalFieldsVisibility(formData: FormData): void {
        const codeValue = (formData.get('code') as string) || '';
        const approvedValue = (formData.get('approved') as string) || '';
        
        // Update preview content
        this.updatePreviewField('previewCode', codeValue, '-');
        this.updatePreviewField('previewApproved', approvedValue, '-');
        
        // Show/hide footer sections based on content
        const footerSection = document.getElementById('footerSection');
        const codeBox = document.getElementById('codeBox');
        const approvedBox = document.getElementById('approvedBox');
        
        if (footerSection && codeBox && approvedBox) {
            const hasCode = codeValue.trim() !== '';
            const hasApproved = approvedValue.trim() !== '';
            
            if (hasCode || hasApproved) {
                footerSection.style.display = 'grid';
                codeBox.style.display = hasCode ? 'block' : 'none';
                approvedBox.style.display = hasApproved ? 'block' : 'none';
            } else {
                footerSection.style.display = 'none';
            }
            }
        }

    private async handleFormSubmit(e: Event): Promise<void> {
        e.preventDefault();
        
        try {
            // Import html2canvas dynamically
            const html2canvas = (await import('html2canvas')).default;
            
            const receiptElement = document.getElementById('receiptPreview');
            if (!receiptElement) {
                throw new Error('Receipt preview element not found');
            }
            
            // Generate the image
            const canvas = await html2canvas(receiptElement, {
                backgroundColor: '#ffffff',
                scale: 2,
                useCORS: true,
                allowTaint: true,
                logging: false,
                width: receiptElement.offsetWidth,
                height: receiptElement.offsetHeight
            });
            
            // Create download link
            const link = document.createElement('a');
            const receiptNumberInput = document.getElementById('receiptNumber') as HTMLInputElement;
            const receiptNumber = this.padReceiptNumber(receiptNumberInput?.value || '003');
            link.download = `recibo-caja-menor-${receiptNumber}.png`;
            link.href = canvas.toDataURL();
            link.click();
            
        } catch (error) {
            console.error('Error generating receipt:', error);
            alert('Error al generar el recibo. Por favor, intente nuevamente.');
        }
    }

    private forceTraditionalColors(element: HTMLElement): void {
        // This method is no longer needed without Tailwind
        // Keeping it as a placeholder in case it's called elsewhere
    }

    private applyInlineStyles(element: HTMLElement): void {
        // This method is no longer needed without Tailwind
        // Keeping it as a placeholder in case it's called elsewhere
    }
}

// Initialize the receipt generator when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing ReceiptGenerator...');
    new ReceiptGenerator();
});
