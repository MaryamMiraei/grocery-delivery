import { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import Button from "../common/Button";
import Input from "../common/Input";
import Modal from "../common/Modal";

import type { IAddressPayload } from "../../types/address";
import { createAddress } from "../../api/addressApi";
import AddressMap from "./AddressMap";

interface IAddressModalFormProps {
  close: () => void;
}

type AddressFormValues = Omit<IAddressPayload, "lat" | "lng">;

const getCurrentLocation = (): Promise<{
  lat: number;
  lng: number;
}> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by your browser."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => {
        reject(new Error("Please allow location access to save your address."));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    );
  });
};


const AddressModalForm = ({ close }: IAddressModalFormProps) => {
  const queryClient = useQueryClient();
  const [locationError, setLocationError] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

const handleGetCurrentLocation = () => {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      setSelectedLocation({
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      });
    },
    () => {
      setLocationError("Unable to access your location.");
    },
    {
      enableHighAccuracy: true,
    },
  );
};



  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressFormValues>({
    defaultValues: {
      label: "home",
      isDefault: false,
    },
  });

  const { mutateAsync, isPending } = useMutation({
    mutationFn: createAddress,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["addresses"],
      });

      close();
    },
  });

  const onSubmit = async (formData: AddressFormValues) => {
    if (!selectedLocation) {
      setLocationError("Please select your delivery location.");
      return;
    }

    try {
      setLocationError("");

      await mutateAsync({
        ...formData,
        lat: selectedLocation.lat,
        lng: selectedLocation.lng,
      });
    } catch {
      setLocationError("Failed to save address.");
    }
  };

  return (
    <Modal
      close={close}
      title="Add New Address"
      description=""
      maxWeight="max-w-lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
        <Input
          id="label"
          label="Label"
          placeholder="Home, Work, etc."
          {...register("label", {
            required: "Address label is required",
          })}
          error={errors.label?.message}
        />

        <Input
          id="address"
          label="Street Address"
          {...register("address", {
            required: "Street address is required",
          })}
          error={errors.address?.message}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input
            id="city"
            label="City"
            {...register("city", {
              required: "City is required",
            })}
            error={errors.city?.message}
          />

          <Input
            id="state"
            label="State"
            {...register("state", {
              required: "State is required",
            })}
            error={errors.state?.message}
          />
        </div>

        <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2">
          <Input
            id="zip"
            label="ZIP Code"
            {...register("zip", {
              required: "ZIP code is required",
            })}
            error={errors.zip?.message}
          />

          <Input
            id="DefaultAddress"
            type="checkbox"
            label="Set as default"
            {...register("isDefault")}
          />
        </div>
        <AddressMap
          position={selectedLocation}
          onPositionChange={setSelectedLocation}
        />
        <Button type="button" onClick={handleGetCurrentLocation}>
          Use My Current Location
        </Button>

        {locationError && (
          <p className="text-sm text-red-500">{locationError}</p>
        )}

        <Button type="submit" fullWidth disabled={isPending}>
          {isPending ? "Saving..." : "Save Address"}
        </Button>
      </form>
    </Modal>
  );
};

export default AddressModalForm;
