import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { FileUploadData } from "uploadthing/types";

const f = createUploadthing();

const auth = (req: Request) => ({ id: "fakeId" }); // Fake auth function

// FileRouter for your app, can contain multiple FileRoutes
export const ourFileRouter = {
  // Define as many FileRoutes as you like, each with a unique 
  // routeSlug
  categoryImage: f({ image: {maxFileSize: "1MB" } }).onUploadComplete(
    async ({ metadata, file })=> {
      console.log("file url", file.url);
      return { uploadedBy: "Nels-Frank" };
    }
  ), 
  studentProfileImage: f({ image: {maxFileSize: "1MB" } }).onUploadComplete(
    async ({ metadata, file })=> {
      console.log("file url", file.url);
      return { uploadedBy: "Nels-Frank" };
    }
  ),
  teacherProfileImage: f({ image: {maxFileSize: "1MB" } }).onUploadComplete(
    async ({ metadata, file })=> {
      console.log("file url", file.url);
      return { uploadedBy: "Nels-Frank" };
    }
  ),
 parentProfileImage: f({ image: {maxFileSize: "1MB" } }).onUploadComplete(
    async ({ metadata, file })=> {
      console.log("file url", file.url);
      return { uploadedBy: "Nels-Frank" };
    }
  ),
  schoolLogo: f({ image: {maxFileSize: "1MB" } }).onUploadComplete(
    async ({ metadata, file })=> {
      console.log("file url", file.url);
      return { uploadedBy: "Nels-Frank" };
    }
  ),
  
  fileUploader: f({
    pdf: {
      maxFileSize: "1MB",
      maxFileCount: 4,
    },

    "application/msword": {
      maxFileSize: "1MB",
      maxFileCount: 4,
    }, // .doc

    "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
      {
        maxFileSize: "1MB",
        maxFileCount: 4,
      }, // .docx

    "application/vnd.ms-excel": {
      maxFileSize: "1MB",
      maxFileCount: 4,
    }, // .xls

    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": {
      maxFileSize: "1MB",
      maxFileCount: 4,
    }, // .xlsx

    "application/vnd.ms-powerpoint": {
      maxFileSize: "1MB",
      maxFileCount: 4,
    }, // .ppt

    "application/vnd.openxmlformats-officedocument.presentationml.presentation":
      {
        maxFileSize: "1MB",
        maxFileCount: 4,
      }, // .pptx

    "text/plain": {
      maxFileSize: "1MB",
      maxFileCount: 4,
    }, // .txt

    "text/csv": {
      maxFileSize: "1MB",
      maxFileCount: 4,
    }, // .csv

    "application/zip": {
      maxFileSize: "1MB",
      maxFileCount: 4,
    }, // .zip

    "application/x-rar-compressed": {
      maxFileSize: "1MB",
      maxFileCount: 4,
    }, // .rar
  })
    .middleware(async ({ req }) => {
      return {};
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("File upload complete");
    }
  ),
  
  imageUploader: f({
    image: {
      /**
       * For full list of options and defaults, see the File Route API reference
       * @see https://docs.uploadthing.com/file-routes#route-config
       */
      maxFileSize: "1MB",
      maxFileCount: 1,
    },
  })
    // Set permissions and file types for this FileRoute
    .middleware(async ({ req }) => {
      // This code runs on your server before upload
      const user = await auth(req);

      // If you throw, the user will not be able to upload
      if (!user) throw new UploadThingError("Unauthorized");

      // Whatever is returned here is accessible in onUploadComplete as `metadata`
      return { userId: user.id };
    })
    .onUploadComplete(
      async ({ metadata, file }) => {
      // This code RUNS ON YOUR SERVER after upload
      console.log("Upload complete for userId:", metadata.userId);

      console.log("file url", file.ufsUrl);

      // !!! Whatever is returned here is sent to the clientside `onClientUploadComplete` callback
      return { uploadedBy: metadata.userId };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
