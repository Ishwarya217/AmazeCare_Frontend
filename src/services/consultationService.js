import { createMedicalRecord } from "./medicalRecordService";
import { createPrescription } from "./prescriptionService";
import { createRecommendedTest } from "./recommendedTestService";

export const completeConsultation = async ({
    medicalRecord,
    prescriptions,
    tests
}) => {

    // Step 1

    const createdRecord =
        await createMedicalRecord(medicalRecord);

    const medicalRecordId =
        createdRecord.medicalRecordId;

    // Step 2

    for (const medicine of prescriptions) {

        await createPrescription({

            medicalRecordId,

            medicineName: medicine.medicineName,

            dosage: medicine.dosage,

            frequency: medicine.frequency,

            foodInstruction: medicine.foodInstruction,

            durationInDays: Number(
                medicine.durationInDays
            ),

            notes: medicine.notes

        });

    }

    // Step 3

    for (const test of tests) {

        await createRecommendedTest({

            medicalRecordId,

            testName: test.testName,

            priority: test.priority,

            testDescription: test.testDescription

        });

    }

    return true;

};